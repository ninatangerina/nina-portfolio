import mongoose from 'mongoose';
import { z } from 'zod';

export const NoteSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
});

const noteMongooseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, maxlength: 200 },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

export const Note = mongoose.model('Note', noteMongooseSchema);
