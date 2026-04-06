<template>
  <div>
    <!-- Header -->
    <div class="mb-5">
      <h1 class="text-xl font-bold text-gray-800">今日飲食紀錄</h1>
      <p class="text-xs text-warm-400 mt-0.5">{{ todayStr }}</p>
    </div>

    <!-- Summary -->
    <div v-if="goalStore.goal" class="card mb-4">
      <div class="flex items-end justify-between mb-3">
        <div>
          <p class="text-xs text-warm-400 mb-0.5">今日攝取</p>
          <span class="text-3xl font-bold text-accent-500">{{ logStore.summary.total_calories.toFixed(0) }}</span>
          <span class="text-sm text-warm-400 ml-1">kcal</span>
        </div>
        <p class="text-xs text-warm-400">目標 {{ goalStore.goal.calories }} kcal</p>
      </div>
      <NutrientBar label="卡路里" :current="logStore.summary.total_calories" :goal="goalStore.goal.calories" unit="kcal" />
      <NutrientBar label="蛋白質" :current="logStore.summary.total_protein" :goal="goalStore.goal.protein" unit="g" />
      <NutrientBar label="碳水化合物" :current="logStore.summary.total_carbs" :goal="goalStore.goal.carbs" unit="g" />
      <NutrientBar label="脂肪" :current="logStore.summary.total_fat" :goal="goalStore.goal.fat" unit="g" />
    </div>

    <!-- Add food -->
    <div class="card mb-4">
      <h3 class="section-title">新增食物</h3>
      <FoodSearchBox @select="onFoodSelect" />
      <div v-if="selectedFood" class="mt-3 p-3 bg-accent-50 rounded-xl border border-accent-100">
        <p class="text-sm font-semibold text-gray-700">{{ selectedFood.name }}</p>
        <div class="flex items-center gap-2 mt-2">
          <input
            v-model.number="servingAmount"
            type="number"
            min="1"
            placeholder="份量"
            class="w-20 input-field"
          />
          <span class="text-sm text-warm-400">g</span>
          <button class="ml-auto btn-primary" @click="addLog">加入</button>
        </div>
        <p class="text-xs text-warm-400 mt-2">
          {{ nutrients.calories }} kcal | 蛋白質 {{ nutrients.protein }}g | 碳水 {{ nutrients.carbs }}g | 脂肪 {{ nutrients.fat }}g
        </p>
      </div>
    </div>

    <!-- Logs -->
    <div class="card">
      <h3 class="section-title">紀錄列表 ({{ logStore.logs.length }})</h3>
      <div v-if="logStore.logs.length === 0" class="py-8 text-center text-warm-300 text-sm">
        今天還沒有紀錄，快來新增吧！
      </div>
      <div
        v-for="log in logStore.logs"
        :key="log.id"
        class="flex items-center gap-3 py-3 border-b border-warm-100 last:border-b-0"
      >
        <div class="w-9 h-9 shrink-0 rounded-lg bg-accent-50 flex items-center justify-center text-sm">🍽️</div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-gray-700 truncate">{{ log.food_name }}</p>
          <p class="text-xs text-warm-400">{{ log.serving_amount }}g · {{ log.calories.toFixed(0) }} kcal</p>
        </div>
        <button
          class="shrink-0 px-2.5 py-1.5 text-xs font-medium text-red-400 border border-red-200 rounded-lg hover:bg-red-50 active:scale-95 transition-all"
          @click="deleteLog(log.id)"
        >
          刪除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import FoodSearchBox from '@/components/FoodSearchBox.vue';
import NutrientBar from '@/components/NutrientBar.vue';
import { useFoodLogStore } from '@/stores/foodLog';
import { useGoalStore } from '@/stores/goal';
import type { Food } from '@/types';

const logStore = useFoodLogStore();
const goalStore = useGoalStore();

const todayStr = new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
const today = new Date().toISOString().slice(0, 10);

const selectedFood = ref<Food | null>(null);
const servingAmount = ref(100);

function calcNutrient(value: number, decimals = 1): string {
  return ((value * servingAmount.value) / 100).toFixed(decimals);
}

const nutrients = computed(() => {
  const f = selectedFood.value;
  if (!f) return { calories: '0', protein: '0', carbs: '0', fat: '0' };
  return {
    calories: calcNutrient(f.calories, 0),
    protein: calcNutrient(f.protein),
    carbs: calcNutrient(f.carbs),
    fat: calcNutrient(f.fat),
  };
});

function onFoodSelect(food: Food) {
  selectedFood.value = food;
  servingAmount.value = 100;
}

async function addLog() {
  if (!selectedFood.value) return;
  const ratio = servingAmount.value / 100;
  const f = selectedFood.value;
  await logStore.addLog({
    food_id: f.id,
    food_name: f.name,
    calories: f.calories * ratio,
    protein: f.protein * ratio,
    carbs: f.carbs * ratio,
    fat: f.fat * ratio,
    serving_amount: servingAmount.value,
    logged_at: today,
  });
  selectedFood.value = null;
}

async function deleteLog(id: string) {
  await logStore.deleteLog(id, today);
}

onMounted(() => {
  logStore.fetchLogs(today);
  goalStore.fetchGoal();
});
</script>
