import express from 'express';
import cors from 'cors';
import foodsRouter from './routes/foods';
import foodLogsRouter from './routes/food-logs';
import goalsRouter from './routes/goals';
import waterLogsRouter from './routes/water-logs';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/foods', foodsRouter);
app.use('/api/food-logs', foodLogsRouter);
app.use('/api/goals', goalsRouter);
app.use('/api/water-logs', waterLogsRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
