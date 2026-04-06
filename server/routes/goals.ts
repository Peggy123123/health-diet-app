import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const goal = db.prepare('SELECT * FROM daily_goals WHERE user_id = ?').get('default');
  res.json(goal);
});

router.put('/', (req: Request, res: Response) => {
  const { calories, protein, carbs, fat } = req.body;
  if (calories == null || protein == null || carbs == null || fat == null) {
    res.status(400).json({ error: '所有營養素目標為必填' });
    return;
  }
  db.prepare(`
    UPDATE daily_goals SET calories = ?, protein = ?, carbs = ?, fat = ?, updated_at = datetime('now')
    WHERE user_id = ?
  `).run(calories, protein, carbs, fat, 'default');

  const goal = db.prepare('SELECT * FROM daily_goals WHERE user_id = ?').get('default');
  res.json(goal);
});

export default router;
