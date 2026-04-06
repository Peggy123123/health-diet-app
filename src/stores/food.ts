import { defineStore } from 'pinia';
import { ref } from 'vue';
import { foodsApi } from '@/api';
import type { Food } from '@/types';

export const useFoodStore = defineStore('food', () => {
  const foods = ref<Food[]>([]);
  const loading = ref(false);

  async function fetchFoods(q?: string) {
    loading.value = true;
    try {
      foods.value = await foodsApi.list(q);
    } finally {
      loading.value = false;
    }
  }

  async function addFood(data: Partial<Food>) {
    const food = await foodsApi.create(data);
    foods.value.unshift(food);
    return food;
  }

  return { foods, loading, fetchFoods, addFood };
});
