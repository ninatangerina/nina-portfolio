import { describe, it, expect } from 'vitest';
import { z } from 'zod';

const ChatRequestSchema = z.object({
  message: z.string().min(1).max(4000),
  provider: z.enum(['anthropic', 'openai']).default('anthropic'),
});

describe('chat route validation', () => {
  it('rejects empty messages', () => {
    expect(ChatRequestSchema.safeParse({ message: '' }).success).toBe(false);
  });

  it('accepts valid messages', () => {
    expect(ChatRequestSchema.safeParse({ message: 'hello' }).success).toBe(true);
  });

  it('rejects messages over 4000 chars', () => {
    expect(ChatRequestSchema.safeParse({ message: 'a'.repeat(4001) }).success).toBe(false);
  });

  it('defaults provider to anthropic', () => {
    const r = ChatRequestSchema.safeParse({ message: 'hello' });
    expect(r.success && r.data.provider).toBe('anthropic');
  });

  it('accepts openai as provider', () => {
    const r = ChatRequestSchema.safeParse({ message: 'hello', provider: 'openai' });
    expect(r.success && r.data.provider).toBe('openai');
  });

  it('rejects unknown providers', () => {
    expect(ChatRequestSchema.safeParse({ message: 'hello', provider: 'gemini' }).success).toBe(false);
  });
});
