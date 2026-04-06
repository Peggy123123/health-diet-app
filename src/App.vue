<template>
  <div class="min-h-screen bg-warm-100 pb-20 lg:pb-0 lg:flex">
    <!-- Desktop sidebar -->
    <nav class="hidden lg:flex fixed top-0 bottom-0 w-56 bg-white/70 backdrop-blur-xl border-r border-warm-200 flex-col px-4 py-6 gap-1 z-10">
      <div class="px-3 pb-5 mb-3 border-b border-warm-200">
        <h2 class="text-xl font-bold text-accent-500 tracking-tight">健康飲食</h2>
        <p class="text-xs text-warm-400 mt-1">每日營養追蹤</p>
      </div>
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-warm-500 transition-all duration-200 hover:bg-accent-50 hover:text-accent-600"
        active-class="!bg-accent-100 !text-accent-600 !font-semibold shadow-sm"
      >
        <span class="w-8 h-8 flex items-center justify-center rounded-lg bg-warm-50 text-base group-[.router-link-active]:bg-accent-200 transition-colors duration-200">{{ item.icon }}</span>
        {{ item.label }}
      </router-link>
    </nav>

    <!-- Mobile bottom tab bar -->
    <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-warm-200 z-50 safe-bottom">
      <div class="flex justify-around items-center h-16">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex flex-col items-center gap-0.5 px-3 py-1.5 text-warm-400 transition-colors duration-200"
          active-class="!text-accent-500"
        >
          <span class="text-xl">{{ item.icon }}</span>
          <span class="text-[10px] font-medium">{{ item.label }}</span>
        </router-link>
      </div>
    </nav>

    <!-- Main content -->
    <main class="flex-1 px-4 pt-6 lg:ml-56 lg:px-8 lg:pt-8 lg:max-w-4xl">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
const navItems = [
  { to: '/', icon: '🍱', label: '今日飲食' },
  { to: '/foods', icon: '📚', label: '食物資料庫' },
  { to: '/goals', icon: '🎯', label: '每日目標' },
  { to: '/stats', icon: '📊', label: '統計圖表' },
];
</script>
