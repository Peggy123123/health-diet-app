<template>
  <div class="mb-3">
    <div class="flex justify-between items-center mb-1.5">
      <span class="text-sm font-semibold text-warm-500">{{ label }}</span>
      <span class="text-xs text-warm-400">{{ current.toFixed(1) }} / {{ goal }} {{ unit }}</span>
    </div>
    <div class="h-2.5 bg-warm-200 rounded-full overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-500 ease-out"
        :style="{ width: barWidth + '%', backgroundColor: barColor }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  label: string;
  current: number;
  goal: number;
  unit: string;
}>();

const ratio = computed(() => (props.current / props.goal) * 100);
const barWidth = computed(() => Math.min(ratio.value, 100));

const barColor = computed(() => {
  const r = ratio.value;
  if (r > 100) return 'var(--color-red-500, #ef4444)';
  if (r >= 80) return 'var(--color-success-500, #22c55e)';
  if (r >= 50) return 'var(--color-accent-400, #f59e42)';
  return 'var(--color-accent-300, #fdba74)';
});
</script>
