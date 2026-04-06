<template>
  <div>
    <h1 class="text-xl font-bold text-gray-800 mb-4">統計圖表</h1>

    <!-- Date picker -->
    <div class="flex items-center gap-2 mb-4">
      <label class="text-sm font-medium text-warm-400">起始日期：</label>
      <input
        v-model="startDate"
        type="date"
        class="input-field !w-auto"
        @change="fetchWeekly"
      />
    </div>

    <!-- Charts -->
    <div class="space-y-4 mb-4">
      <div class="card">
        <h3 class="section-title">每日卡路里攝取</h3>
        <Bar v-if="calChartData" :data="calChartData" :options="chartOptions" />
        <p v-else class="text-center text-warm-300 text-sm py-8">此區間無資料</p>
      </div>
      <div class="card">
        <h3 class="section-title">營養素趨勢</h3>
        <Line v-if="nutrientChartData" :data="nutrientChartData" :options="chartOptions" />
        <p v-else class="text-center text-warm-300 text-sm py-8">此區間無資料</p>
      </div>
    </div>

    <!-- Weekly averages -->
    <div v-if="weeklyData.length > 0" class="card">
      <h3 class="section-title">週平均</h3>
      <div class="grid grid-cols-2 gap-3">
        <div class="text-center p-3 bg-accent-50 rounded-xl">
          <span class="block text-xl font-bold text-accent-500">{{ avgCalories }}</span>
          <span class="text-[10px] text-warm-400">平均卡路里 (kcal)</span>
        </div>
        <div class="text-center p-3 bg-blue-50 rounded-xl">
          <span class="block text-xl font-bold text-blue-500">{{ avgProtein }}</span>
          <span class="text-[10px] text-warm-400">平均蛋白質 (g)</span>
        </div>
        <div class="text-center p-3 bg-amber-50 rounded-xl">
          <span class="block text-xl font-bold text-amber-500">{{ avgCarbs }}</span>
          <span class="text-[10px] text-warm-400">平均碳水 (g)</span>
        </div>
        <div class="text-center p-3 bg-red-50 rounded-xl">
          <span class="block text-xl font-bold text-red-400">{{ avgFat }}</span>
          <span class="text-[10px] text-warm-400">平均脂肪 (g)</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { Bar, Line } from 'vue-chartjs';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  Title, Tooltip, Legend
} from 'chart.js';
import { foodLogsApi } from '@/api';
import { useGoalStore } from '@/stores/goal';
import type { WeeklySummary } from '@/types';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const goalStore = useGoalStore();
const weeklyData = ref<WeeklySummary[]>([]);

const today = new Date();
const weekAgo = new Date(today);
weekAgo.setDate(weekAgo.getDate() - 6);
const startDate = ref(weekAgo.toISOString().slice(0, 10));

async function fetchWeekly() {
  weeklyData.value = await foodLogsApi.weekly(startDate.value);
}

const labels = computed(() => weeklyData.value.map(d => d.date.slice(5)));

const calChartData = computed(() => {
  if (weeklyData.value.length === 0) return null;
  const goalCal = goalStore.goal?.calories ?? 2000;
  return {
    labels: labels.value,
    datasets: [
      { label: '卡路里', data: weeklyData.value.map(d => d.total_calories), backgroundColor: '#f59e42', borderRadius: 6 },
      { label: '目標', data: weeklyData.value.map(() => goalCal), type: 'line' as const, borderColor: '#d4722b', borderDash: [5, 5], pointRadius: 0, fill: false },
    ],
  } as any;
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: { position: 'bottom' as const, labels: { usePointStyle: true, boxWidth: 6, padding: 16, font: { size: 11 } } },
  },
  scales: {
    y: { beginAtZero: true, grid: { color: '#f5efe7' }, ticks: { font: { size: 10 } } },
    x: { grid: { display: false }, ticks: { font: { size: 10 } } },
  },
};

const nutrientChartData = computed(() => {
  if (weeklyData.value.length === 0) return null;
  return {
    labels: labels.value,
    datasets: [
      { label: '蛋白質 (g)', data: weeklyData.value.map(d => d.total_protein), borderColor: '#3b82f6', fill: false, tension: 0.4, pointBackgroundColor: '#3b82f6' },
      { label: '碳水化合物 (g)', data: weeklyData.value.map(d => d.total_carbs), borderColor: '#f59e0b', fill: false, tension: 0.4, pointBackgroundColor: '#f59e0b' },
      { label: '脂肪 (g)', data: weeklyData.value.map(d => d.total_fat), borderColor: '#f87171', fill: false, tension: 0.4, pointBackgroundColor: '#f87171' },
    ],
  };
});

const averages = computed(() => {
  const len = weeklyData.value.length;
  if (len === 0) return { calories: '0', protein: '0', carbs: '0', fat: '0' };
  const sum = weeklyData.value.reduce(
    (acc, d) => ({
      calories: acc.calories + d.total_calories,
      protein: acc.protein + d.total_protein,
      carbs: acc.carbs + d.total_carbs,
      fat: acc.fat + d.total_fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
  return {
    calories: (sum.calories / len).toFixed(0),
    protein: (sum.protein / len).toFixed(0),
    carbs: (sum.carbs / len).toFixed(0),
    fat: (sum.fat / len).toFixed(0),
  };
});
const avgCalories = computed(() => averages.value.calories);
const avgProtein = computed(() => averages.value.protein);
const avgCarbs = computed(() => averages.value.carbs);
const avgFat = computed(() => averages.value.fat);

onMounted(() => {
  goalStore.fetchGoal();
  fetchWeekly();
});
</script>
