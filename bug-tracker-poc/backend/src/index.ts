import express from 'express';
import cors from 'cors';
import bugsRouter from './routes/bugs.js';
import * as store from './store.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/bugs', bugsRouter);

app.delete('/api/bugs/__reset', (req, res) => {
  store.reset();
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
