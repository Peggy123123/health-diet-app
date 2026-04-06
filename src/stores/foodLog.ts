import { defineStore } from 'pinia';
import { ref } from 'vue';
import { foodLogsApi } from '@/api';
import type { FoodLog, DailySummary } from '@/types';

export const useFoodLogStore = defineStore('foodLog', () => {
  const logs = ref<FoodLog[]>([]);
  const summary = ref<DailySummary>({ total_calories: 0, total_protein: 0, total_carbs: 0, total_fat: 0, log_count: 0 });
  const loading = ref(false);

  async function fetchLogs(date: string) {
    loading.value = true;
    try {
      const [logsData, summaryData] = await Promise.all([
        foodLogsApi.list(date),
        foodLogsApi.summary(date),
      ]);
      logs.value = logsData;
      summary.value = summaryData;
    } finally {
      loading.value = false;
    }
  }

  async function addLog(data: Partial<FoodLog>) {
    const log = await foodLogsApi.create(data);
    logs.value.unshift(log);
    // Refresh summary
    if (data.logged_at) {
      summary.value = await foodLogsApi.summary(data.logged_at);
    }
    return log;
  }

  async function deleteLog(id: string, date: string) {
    await foodLogsApi.delete(id);
    logs.value = logs.value.filter(l => l.id !== id);
    summary.value = await foodLogsApi.summary(date);
  }

  return { logs, summary, loading, fetchLogs, addLog, deleteLog };
});
