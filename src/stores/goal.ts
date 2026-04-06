import { defineStore } from 'pinia';
import { ref } from 'vue';
import { goalsApi } from '@/api';
import type { DailyGoal } from '@/types';

export const useGoalStore = defineStore('goal', () => {
  const goal = ref<DailyGoal | null>(null);

  async function fetchGoal() {
    goal.value = await goalsApi.get();
  }

  async function updateGoal(data: Pick<DailyGoal, 'calories' | 'protein' | 'carbs' | 'fat'>) {
    goal.value = await goalsApi.update(data);
  }

  return { goal, fetchGoal, updateGoal };
});
