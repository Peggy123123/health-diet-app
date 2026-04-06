import { createRouter, createWebHistory } from 'vue-router';
import TodayView from '@/views/TodayView.vue';
import FoodsView from '@/views/FoodsView.vue';
import GoalsView from '@/views/GoalsView.vue';
import StatsView from '@/views/StatsView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'today', component: TodayView },
    { path: '/foods', name: 'foods', component: FoodsView },
    { path: '/goals', name: 'goals', component: GoalsView },
    { path: '/stats', name: 'stats', component: StatsView },
  ],
});

export default router;
