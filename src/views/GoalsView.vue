<template>
  <div>
    <h1 class="text-xl font-bold text-gray-800 mb-4">每日目標設定</h1>

    <div v-if="goalStore.goal" class="card mb-4">
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label class="form-label">每日卡路里 (kcal)</label>
          <input v-model.number="form.calories" type="number" min="0" class="input-field font-medium" />
        </div>
        <div>
          <label class="form-label">蛋白質 (g)</label>
          <input v-model.number="form.protein" type="number" min="0" class="input-field font-medium" />
        </div>
        <div>
          <label class="form-label">碳水化合物 (g)</label>
          <input v-model.number="form.carbs" type="number" min="0" class="input-field font-medium" />
        </div>
        <div>
          <label class="form-label">脂肪 (g)</label>
          <input v-model.number="form.fat" type="number" min="0" class="input-field font-medium" />
        </div>
      </div>
      <button class="w-full btn-primary" :disabled="saving" @click="save">
        {{ saving ? '儲存中...' : '儲存目標' }}
      </button>
      <p v-if="saved" class="text-sm text-success-500 font-medium mt-3 text-center">已儲存！</p>
    </div>

    <!-- Reference table -->
    <div class="card">
      <h3 class="section-title">建議參考</h3>
      <div class="overflow-x-auto -mx-1">
        <table class="w-full text-sm min-w-[320px]">
          <thead>
            <tr class="bg-warm-50">
              <th class="text-left px-3 py-2 font-medium text-warm-400 text-xs"></th>
              <th class="px-3 py-2 font-medium text-warm-400 text-xs">一般成人</th>
              <th class="px-3 py-2 font-medium text-warm-400 text-xs">減重</th>
              <th class="px-3 py-2 font-medium text-warm-400 text-xs">增肌</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in refRows" :key="row.label" class="border-t border-warm-100">
              <td class="px-3 py-2 font-medium text-gray-700 text-xs">{{ row.label }}</td>
              <td class="px-3 py-2 text-center text-warm-500 text-xs">{{ row.normal }}</td>
              <td class="px-3 py-2 text-center text-warm-500 text-xs">{{ row.lose }}</td>
              <td class="px-3 py-2 text-center text-warm-500 text-xs">{{ row.gain }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, onUnmounted, watch } from 'vue';
import { useGoalStore } from '@/stores/goal';

const goalStore = useGoalStore();
const form = reactive({ calories: 2000, protein: 60, carbs: 250, fat: 65 });
const saving = ref(false);
const saved = ref(false);
let savedTimer: ReturnType<typeof setTimeout>;

const refRows = [
  { label: '卡路里', normal: '2000 kcal', lose: '1500 kcal', gain: '2500 kcal' },
  { label: '蛋白質', normal: '60g', lose: '80g', gain: '120g' },
  { label: '碳水化合物', normal: '250g', lose: '150g', gain: '300g' },
  { label: '脂肪', normal: '65g', lose: '50g', gain: '80g' },
];

watch(() => goalStore.goal, (g) => {
  if (g) Object.assign(form, { calories: g.calories, protein: g.protein, carbs: g.carbs, fat: g.fat });
}, { immediate: true });

async function save() {
  saving.value = true;
  saved.value = false;
  await goalStore.updateGoal(form);
  saving.value = false;
  saved.value = true;
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => saved.value = false, 2000);
}

onUnmounted(() => clearTimeout(savedTimer));

onMounted(() => goalStore.fetchGoal());
</script>
