import { describe, expect, it } from 'vitest';
import { decodeInput, encodeInput, DEFAULT_INPUT } from '@/lib/url';

describe('URL serialization', () => {
  it('round-trips encode → decode', () => {
    const input = {
      grossAnnual: 45_000,
      region: 'CAT' as const,
      children: 2,
      jointReturn: true,
      monthlySavings: 350,
    };
    const encoded = encodeInput(input);
    const decoded = decodeInput(encoded);
    expect(decoded).toEqual(input);
  });

  it('missing params → defaults', () => {
    const decoded = decodeInput(new URLSearchParams());
    expect(decoded).toEqual(DEFAULT_INPUT);
  });

  it('invalid region → fallback MAD', () => {
    const params = new URLSearchParams('r=INVALID');
    expect(decodeInput(params).region).toBe('MAD');
  });

  it('clamps out-of-range gross', () => {
    const low = decodeInput(new URLSearchParams('g=1000'));
    expect(low.grossAnnual).toBe(6000);
    const high = decodeInput(new URLSearchParams('g=999999'));
    expect(high.grossAnnual).toBe(500_000);
  });

  it('clamps children and savings', () => {
    const params = decodeInput(new URLSearchParams('c=99&s=50000'));
    expect(params.children).toBe(10);
    expect(params.monthlySavings).toBe(10_000);
  });
});
