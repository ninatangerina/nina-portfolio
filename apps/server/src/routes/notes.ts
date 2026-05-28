import { Router } from 'express';
import { Note, NoteSchema } from '../models/Note.js';

export const notesRouter = Router();

notesRouter.get('/', async (_req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

notesRouter.post('/', async (req, res) => {
  const result = NoteSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.flatten() });
    return;
  }
  const note = await Note.create(result.data);
  res.status(201).json(note);
});

notesRouter.delete('/:id', async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.status(204).end();
});
