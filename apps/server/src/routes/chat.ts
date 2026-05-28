import { Router } from 'express';
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { z } from 'zod';

export const chatRouter = Router();

const ChatRequestSchema = z.object({
  message: z.string().min(1).max(4000),
  provider: z.enum(['anthropic', 'openai']).default('anthropic'),
});

const anthropic = new Anthropic();
const openai = new OpenAI();

async function callAnthropic(message: string): Promise<string> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    messages: [{ role: 'user', content: message }],
  });
  return response.content.find((b) => b.type === 'text')?.text ?? '';
}

async function callOpenAI(message: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    max_tokens: 1024,
    messages: [{ role: 'user', content: message }],
  });
  return response.choices[0]?.message.content ?? '';
}

chatRouter.post('/', async (req, res) => {
  const result = ChatRequestSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.flatten() });
    return;
  }

  const { message, provider } = result.data;
  try {
    const reply = provider === 'openai' ? await callOpenAI(message) : await callAnthropic(message);
    res.json({ reply, provider });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'LLM request failed';
    res.status(502).json({ error: message });
  }
});
