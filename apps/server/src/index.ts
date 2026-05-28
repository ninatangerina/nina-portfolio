import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { chatRouter } from './routes/chat.js';
import { notesRouter } from './routes/notes.js';

const app = express();
const PORT = process.env.PORT ?? 3001;
const MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/mern-llm-proto';

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', mongo: mongoose.connection.readyState });
});

app.use('/api/chat', chatRouter);
app.use('/api/notes', notesRouter);

// JSON error handler — catches anything that slips through route handlers
app.use((_err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const msg = _err instanceof Error ? _err.message : 'Internal server error';
  res.status(500).json({ error: msg });
});

async function start() {
  await mongoose.connect(MONGODB_URI);
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

start().catch(console.error);
