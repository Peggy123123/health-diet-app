import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  const q = req.query.q as string | undefined;
  if (q) {
    const foods = db.prepare('SELECT * FROM foods WHERE name LIKE ?').all(`%${q}%`);
    res.json(foods);
  } else {
    const foods = db.prepare('SELECT * FROM foods').all();
    res.json(foods);
  }
});

router.get('/:id', (req: Request, res: Response) => {
  const food = db.prepare('SELECT * FROM foods WHERE id = ?').get(req.params.id);
  if (!food) {
    res.status(404).json({ error: '找不到此食物' });
    return;
  }
  res.json(food);
});

router.post('/', (req: Request, res: Response) => {
  const { name, calories, protein, carbs, fat, fiber, serving_size, serving_unit } = req.body;
  if (!name || calories == null) {
    res.status(400).json({ error: '名稱和卡路里為必填' });
    return;
  }
  const id = uuidv4();
  db.prepare(`
    INSERT INTO foods (id, name, calories, protein, carbs, fat, fiber, serving_size, serving_unit, is_custom)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `).run(id, name, calories, protein || 0, carbs || 0, fat || 0, fiber || 0, serving_size || 100, serving_unit || 'g');

  const food = db.prepare('SELECT * FROM foods WHERE id = ?').get(id);
  res.status(201).json(food);
});

export default router;
