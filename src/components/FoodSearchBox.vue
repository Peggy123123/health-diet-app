<template>
  <div class="relative" ref="containerRef">
    <div class="relative">
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
      <input
        v-model="query"
        type="text"
        placeholder="搜尋食物..."
        class="input-field !pl-10 placeholder:text-warm-300"
        @input="onSearch"
        @focus="showDropdown = true"
      />
    </div>
    <div
      v-if="showDropdown && results.length > 0"
      class="absolute top-full left-0 right-0 mt-1.5 bg-white border border-warm-200 rounded-xl shadow-lg shadow-warm-200/50 max-h-60 overflow-y-auto z-20"
    >
      <div
        v-for="food in results"
        :key="food.id"
        class="flex justify-between items-center px-4 py-3 cursor-pointer transition-colors hover:bg-accent-50 first:rounded-t-xl last:rounded-b-xl"
        @click="selectFood(food)"
      >
        <span class="text-sm font-medium text-gray-700">{{ food.name }}</span>
        <span class="text-xs text-warm-400">{{ food.calories }} kcal/100g</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { foodsApi } from '@/api';
import type { Food } from '@/types';

const emit = defineEmits<{ select: [food: Food] }>();

const query = ref('');
const results = ref<Food[]>([]);
const showDropdown = ref(false);
const containerRef = ref<HTMLElement | null>(null);
let timer: ReturnType<typeof setTimeout>;

function onSearch() {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (query.value.trim()) {
      results.value = await foodsApi.list(query.value.trim());
    } else {
      results.value = [];
    }
  }, 300);
}

function selectFood(food: Food) {
  emit('select', food);
  query.value = '';
  results.value = [];
  showDropdown.value = false;
}

function onClickOutside(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    showDropdown.value = false;
  }
}

onMounted(() => document.addEventListener('click', onClickOutside));
onUnmounted(() => {
  clearTimeout(timer);
  document.removeEventListener('click', onClickOutside);
});
</script>
