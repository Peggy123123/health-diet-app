<template>
  <div>
    <h1 class="text-xl font-bold text-gray-800 mb-4">食物資料庫</h1>

    <!-- Search -->
    <div class="relative mb-3">
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
      <input
        v-model="query"
        type="text"
        placeholder="搜尋食物名稱..."
        class="input-field !pl-10 placeholder:text-warm-300"
        @input="onSearch"
      />
    </div>

    <!-- Add custom food form -->
    <div v-if="showAddForm" class="card mb-4">
      <h3 class="section-title">新增自訂食物 (每 100g)</h3>
      <div class="space-y-3">
        <div>
          <label class="form-label">名稱</label>
          <input v-model="newFood.name" type="text" class="input-field" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="form-label">卡路里 (kcal)</label>
            <input v-model.number="newFood.calories" type="number" class="input-field" />
          </div>
          <div>
            <label class="form-label">蛋白質 (g)</label>
            <input v-model.number="newFood.protein" type="number" class="input-field" />
          </div>
          <div>
            <label class="form-label">碳水化合物 (g)</label>
            <input v-model.number="newFood.carbs" type="number" class="input-field" />
          </div>
          <div>
            <label class="form-label">脂肪 (g)</label>
            <input v-model.number="newFood.fat" type="number" class="input-field" />
          </div>
          <div>
            <label class="form-label">纖維 (g)</label>
            <input v-model.number="newFood.fiber" type="number" class="input-field" />
          </div>
        </div>
      </div>
      <div class="flex gap-2 mt-4">
        <button class="flex-1 btn-primary" @click="saveFood">儲存</button>
        <button class="flex-1 py-2.5 bg-warm-100 hover:bg-warm-200 text-warm-500 text-sm font-medium rounded-xl transition-colors" @click="showAddForm = false">取消</button>
      </div>
    </div>

    <button
      v-else
      class="w-full py-3 mb-4 bg-white border-2 border-dashed border-accent-300 text-accent-500 font-medium text-sm rounded-xl hover:bg-accent-50 active:scale-[0.98] transition-all"
      @click="showAddForm = true"
    >
      + 新增自訂食物
    </button>

    <!-- Food list -->
    <div class="space-y-3">
      <div v-for="food in foodStore.foods" :key="food.id" class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="text-sm font-semibold text-gray-700">{{ food.name }}</span>
          <span v-if="food.is_custom" class="text-[10px] font-medium bg-accent-100 text-accent-600 px-1.5 py-0.5 rounded">自訂</span>
        </div>
        <div class="flex gap-4">
          <div class="text-center">
            <span class="block text-base font-bold text-accent-500">{{ food.calories }}</span>
            <span class="text-[10px] text-warm-400">kcal</span>
          </div>
          <div class="text-center">
            <span class="block text-base font-bold text-blue-500">{{ food.protein }}</span>
            <span class="text-[10px] text-warm-400">蛋白質g</span>
          </div>
          <div class="text-center">
            <span class="block text-base font-bold text-amber-500">{{ food.carbs }}</span>
            <span class="text-[10px] text-warm-400">碳水g</span>
          </div>
          <div class="text-center">
            <span class="block text-base font-bold text-red-400">{{ food.fat }}</span>
            <span class="text-[10px] text-warm-400">脂肪g</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import { useFoodStore } from '@/stores/food';

const foodStore = useFoodStore();
const query = ref('');
const showAddForm = ref(false);
const newFood = reactive({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });

let timer: ReturnType<typeof setTimeout>;
function onSearch() {
  clearTimeout(timer);
  timer = setTimeout(() => foodStore.fetchFoods(query.value.trim() || undefined), 300);
}

onUnmounted(() => clearTimeout(timer));

async function saveFood() {
  if (!newFood.name) return;
  await foodStore.addFood({ ...newFood });
  Object.assign(newFood, { name: '', calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  showAddForm.value = false;
}

onMounted(() => foodStore.fetchFoods());
</script>
