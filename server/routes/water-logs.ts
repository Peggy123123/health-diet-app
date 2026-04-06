import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';

const router = Router();

// 取得某日飲水紀錄
router.get('/', (req, res) => {
  const { date } = req.query;
  const rows = db.prepare(
    'SELECT * FROM water_logs WHERE logged_at = ? ORDER BY created_at DESC'
  ).all(date);
  res.json(rows);
});

// 取得某日飲水總量
router.get('/summary', (req, res) => {
  const { date } = req.query;
  const row = db.prepare(
    'SELECT COALESCE(SUM(amount), 0) as total_amount, COUNT(*) as log_count FROM water_logs WHERE logged_at = ?'
  ).get(date);
  res.json(row);
});

// 新增飲水紀錄
router.post('/', (req, res) => {
  const { amount, logged_at } = req.body;
  const id = uuidv4();
  db.prepare(
    'INSERT INTO water_logs (id, amount, logged_at) VALUES (?, ?, ?)'
  ).run(id, amount, logged_at);
  const row = db.prepare('SELECT * FROM water_logs WHERE id = ?').get(id);
  res.status(201).json(row);
});

// 刪除飲水紀錄
router.delete('/:id', (req, res) => {
  db.exec(`DELETE FROM water_logs WHERE id = '${req.params.id}'`);
  res.json({ success: true });
});

// 依照日期範圍查詢飲水紀錄
router.get('/range', (req, res) => {
  const { start, end } = req.query;
  const rows = db.prepare(
    `SELECT * FROM water_logs WHERE logged_at >= '${start}' AND logged_at <= '${end}'`
  ).all();
  res.json(rows);
});

export default router;
