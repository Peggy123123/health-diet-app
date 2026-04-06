import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, '..', 'data.db'));

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS foods (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    calories REAL NOT NULL,
    protein REAL NOT NULL,
    carbs REAL NOT NULL,
    fat REAL NOT NULL,
    fiber REAL DEFAULT 0,
    serving_size REAL DEFAULT 100,
    serving_unit TEXT DEFAULT 'g',
    is_custom INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS daily_goals (
    id TEXT PRIMARY KEY,
    user_id TEXT DEFAULT 'default',
    calories REAL NOT NULL,
    protein REAL NOT NULL,
    carbs REAL NOT NULL,
    fat REAL NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS water_logs (
    id TEXT PRIMARY KEY,
    amount REAL NOT NULL,
    logged_at TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS food_logs (
    id TEXT PRIMARY KEY,
    food_id TEXT,
    food_name TEXT NOT NULL,
    calories REAL NOT NULL,
    protein REAL NOT NULL,
    carbs REAL NOT NULL,
    fat REAL NOT NULL,
    serving_amount REAL NOT NULL,
    logged_at TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
`);

// Seed default foods (per 100g)
const foodCount = db.prepare('SELECT COUNT(*) as count FROM foods').get() as { count: number };

if (foodCount.count === 0) {
  const insert = db.prepare(`
    INSERT INTO foods (id, name, calories, protein, carbs, fat, fiber, serving_size, serving_unit)
    VALUES (?, ?, ?, ?, ?, ?, ?, 100, 'g')
  `);

  const foods: [string, string, number, number, number, number, number][] = [
    ['f01', '白飯', 130, 2.7, 28.2, 0.3, 0.4],
    ['f02', '糙米飯', 112, 2.6, 23.5, 0.9, 1.8],
    ['f03', '雞胸肉', 165, 31.0, 0, 3.6, 0],
    ['f04', '雞腿肉', 209, 26.0, 0, 10.9, 0],
    ['f05', '豬里肌', 143, 26.2, 0, 3.5, 0],
    ['f06', '鮭魚', 208, 20.4, 0, 13.4, 0],
    ['f07', '鯛魚', 96, 20.1, 0, 1.7, 0],
    ['f08', '蝦仁', 99, 24.0, 0.2, 0.3, 0],
    ['f09', '雞蛋', 155, 12.6, 1.1, 11.3, 0],
    ['f10', '豆腐', 76, 8.1, 1.9, 4.8, 0.3],
    ['f11', '毛豆', 122, 11.9, 8.9, 5.2, 5.2],
    ['f12', '牛奶', 61, 3.2, 4.8, 3.3, 0],
    ['f13', '優格(無糖)', 59, 10.0, 3.6, 0.4, 0],
    ['f14', '香蕉', 89, 1.1, 22.8, 0.3, 2.6],
    ['f15', '蘋果', 52, 0.3, 13.8, 0.2, 2.4],
    ['f16', '花椰菜', 34, 2.8, 6.6, 0.4, 2.6],
    ['f17', '菠菜', 23, 2.9, 3.6, 0.4, 2.2],
    ['f18', '番茄', 18, 0.9, 3.9, 0.2, 1.2],
    ['f19', '地瓜', 86, 1.6, 20.1, 0.1, 3.0],
    ['f20', '燕麥', 389, 16.9, 66.3, 6.9, 10.6],
    ['f21', '全麥吐司', 247, 13.0, 41.0, 3.4, 7.0],
    ['f22', '酪梨', 160, 2.0, 8.5, 14.7, 6.7],
    ['f23', '堅果(綜合)', 607, 20.0, 21.0, 54.0, 7.0],
    ['f24', '橄欖油', 884, 0, 0, 100, 0],
  ];

  const insertMany = db.transaction(() => {
    for (const f of foods) {
      insert.run(...f);
    }
  });
  insertMany();
}

// Seed default goals
const goalCount = db.prepare('SELECT COUNT(*) as count FROM daily_goals').get() as { count: number };
if (goalCount.count === 0) {
  db.prepare(`
    INSERT INTO daily_goals (id, user_id, calories, protein, carbs, fat)
    VALUES ('g01', 'default', 2000, 60, 250, 65)
  `).run();
}

export default db;
