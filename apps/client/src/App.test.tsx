import { describe, it, expect } from 'vitest';

describe('App smoke test', () => {
  it('runs vitest in client', () => {
    expect(1 + 1).toBe(2);
  });
});
