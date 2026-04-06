export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  serving_size: number;
  serving_unit: string;
  is_custom: number;
}

export interface FoodLog {
  id: string;
  food_id: string | null;
  food_name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving_amount: number;
  logged_at: string;
  created_at: string;
}

export interface DailyGoal {
  id: string;
  user_id: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface WaterLog {
  id: string;
  amount: number;
  logged_at: string;
  created_at: string;
}

export interface DailySummary {
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
  log_count: number;
}

export interface WeeklySummary {
  date: string;
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
}
