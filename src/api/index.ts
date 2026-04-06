import axios from 'axios';
import type { Food, FoodLog, DailyGoal, DailySummary, WeeklySummary, WaterLog } from '@/types';

const api = axios.create({ baseURL: '/api' });

export const foodsApi = {
  list: (q?: string) => api.get<Food[]>('/foods', { params: q ? { q } : {} }).then(r => r.data),
  get: (id: string) => api.get<Food>(`/foods/${id}`).then(r => r.data),
  create: (data: Partial<Food>) => api.post<Food>('/foods', data).then(r => r.data),
};

export const foodLogsApi = {
  list: (date: string) => api.get<FoodLog[]>('/food-logs', { params: { date } }).then(r => r.data),
  summary: (date: string) => api.get<DailySummary>('/food-logs/summary', { params: { date } }).then(r => r.data),
  weekly: (start: string) => api.get<WeeklySummary[]>('/food-logs/weekly', { params: { start } }).then(r => r.data),
  create: (data: Partial<FoodLog>) => api.post<FoodLog>('/food-logs', data).then(r => r.data),
  delete: (id: string) => api.delete(`/food-logs/${id}`).then(r => r.data),
};

export const waterLogsApi = {
  list: (date: string) => api.get<WaterLog[]>('/water-logs', { params: { date } }).then(r => r.data),
  summary: (date: string) => api.get<{ total_amount: number; log_count: number }>('/water-logs/summary', { params: { date } }).then(r => r.data),
  create: (data: { amount: number; logged_at: string }) => api.post<WaterLog>('/water-logs', data).then(r => r.data),
  delete: (id: string) => api.delete(`/water-logs/${id}`).then(r => r.data),
};

export const goalsApi = {
  get: () => api.get<DailyGoal>('/goals').then(r => r.data),
  update: (data: Pick<DailyGoal, 'calories' | 'protein' | 'carbs' | 'fat'>) =>
    api.put<DailyGoal>('/goals', data).then(r => r.data),
};
