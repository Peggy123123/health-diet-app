import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';

const router = Router();

// Get logs for a specific date
router.get('/', (req: Request, res: Response) => {
  const date = (req.query.date as string) || new Date().toISOString().slice(0, 10);
  const logs = db.prepare('SELECT * FROM food_logs WHERE logged_at = ? ORDER BY created_at DESC').all(date);
  res.json(logs);
});

// Get daily summary
router.get('/summary', (req: Request, res: Response) => {
  const date = (req.query.date as string) || new Date().toISOString().slice(0, 10);
  const summary = db.prepare(`
    SELECT
      COALESCE(SUM(calories), 0) as total_calories,
      COALESCE(SUM(protein), 0) as total_protein,
      COALESCE(SUM(carbs), 0) as total_carbs,
      COALESCE(SUM(fat), 0) as total_fat,
      COUNT(*) as log_count
    FROM food_logs WHERE logged_at = ?
  `).get(date);
  res.json(summary);
});

// Get weekly summary for charts
router.get('/weekly', (req: Request, res: Response) => {
  const start = req.query.start as string;
  if (!start) {
    res.status(400).json({ error: '需要 start 參數 (YYYY-MM-DD)' });
    return;
  }
  const endDate = new Date(start);
  endDate.setDate(endDate.getDate() + 6);
  const end = endDate.toISOString().slice(0, 10);

  const data = db.prepare(`
    SELECT
      logged_at as date,
      SUM(calories) as total_calories,
      SUM(protein) as total_protein,
      SUM(carbs) as total_carbs,
      SUM(fat) as total_fat
    FROM food_logs
    WHERE logged_at >= ? AND logged_at <= ?
    GROUP BY logged_at
    ORDER BY logged_at
  `).all(start, end);
  res.json(data);
});

// Create a food log
router.post('/', (req: Request, res: Response) => {
  const { food_id, food_name, calories, protein, carbs, fat, serving_amount, logged_at } = req.body;
  if (!food_name || calories == null || !serving_amount) {
    res.status(400).json({ error: '缺少必要欄位' });
    return;
  }
  const id = uuidv4();
  const date = logged_at || new Date().toISOString().slice(0, 10);

  db.prepare(`
    INSERT INTO food_logs (id, food_id, food_name, calories, protein, carbs, fat, serving_amount, logged_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, food_id || null, food_name, calories, protein || 0, carbs || 0, fat || 0, serving_amount, date);

  const log = db.prepare('SELECT * FROM food_logs WHERE id = ?').get(id);
  res.status(201).json(log);
});

// Delete a food log
router.delete('/:id', (req: Request, res: Response) => {
  const result = db.prepare('DELETE FROM food_logs WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    res.status(404).json({ error: '找不到此紀錄' });
    return;
  }
  res.json({ success: true });
});

export default router;
