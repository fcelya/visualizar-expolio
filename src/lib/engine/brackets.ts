import type { TaxBracket } from '@/lib/data/types';

export function applyBrackets(base: number, brackets: TaxBracket[]): number {
  if (base <= 0) return 0;

  let tax = 0;
  let previousLimit = 0;

  for (const bracket of brackets) {
    const upper = bracket.upTo ?? Infinity;
    if (base <= previousLimit) break;

    const taxableInBracket = Math.min(base, upper) - previousLimit;
    if (taxableInBracket > 0) {
      tax += taxableInBracket * bracket.rate;
    }

    previousLimit = upper;
    if (bracket.upTo === null) break;
  }

  return tax;
}

export function sumRates(rates: Record<string, number>): number {
  return Object.values(rates).reduce((acc, rate) => acc + rate, 0);
}
