import { describe, expect, it } from 'vitest';
import { calculate } from '@/lib/engine/calculate';
import type { CalculatorInput } from '@/lib/engine/types';

const baseInput: CalculatorInput = {
  grossAnnual: 30_000,
  region: 'MAD',
  children: 0,
  jointReturn: false,
  monthlySavings: 200,
};

describe('calculate', () => {
  it('reference case: 30k MAD, 0 children, 200€/month savings', () => {
    const result = calculate(baseInput);

    expect(result.valueGenerated).toBeGreaterThan(30_000);
    expect(result.employerSS).toBeGreaterThan(0);
    expect(result.employeeSS).toBeGreaterThan(0);
    expect(result.irpf).toBeGreaterThan(0);
    expect(result.netIncome).toBeLessThan(30_000);
    expect(result.vat).toBeGreaterThan(0);
    expect(result.excise).toBeGreaterThan(0);
    expect(result.totalToState).toBeGreaterThan(
      result.employerSS + result.employeeSS + result.irpf,
    );
    expect(result.effectiveRateOnValue).toBeGreaterThan(0);
    expect(result.effectiveRateOnValue).toBeLessThan(1);
  });

  it('changing CCAA changes IRPF', () => {
    const mad = calculate({ ...baseInput, region: 'MAD' });
    const cva = calculate({ ...baseInput, region: 'CVA' });
    expect(cva.irpf).toBeGreaterThan(mad.irpf);
  });

  it('savings >= net => consumption and VAT are zero', () => {
    const result = calculate({ ...baseInput, monthlySavings: 5_000 });
    expect(result.consumption).toBe(0);
    expect(result.vat).toBe(0);
    expect(result.excise).toBe(0);
  });

  it('caps social security base at maxAnnualBase', () => {
    const low = calculate({ ...baseInput, grossAnnual: 30_000 });
    const high = calculate({ ...baseInput, grossAnnual: 200_000 });
    expect(high.employeeSS).toBeGreaterThan(low.employeeSS);
    const capped = calculate({ ...baseInput, grossAnnual: 500_000 });
    expect(capped.employeeSS).toBe(high.employeeSS);
  });

  it('foral regions return warning', () => {
    const result = calculate({ ...baseInput, region: 'PV' });
    expect(result.warnings).toContain('foral');
  });

  it('breakdown sums to valueGenerated', () => {
    const result = calculate(baseInput);
    const stateTake = result.breakdown
      .filter((b) => b.concept !== 'Lo que te queda')
      .reduce((acc, b) => acc + b.amount, 0);
    const takeHome = result.breakdown.find(
      (b) => b.concept === 'Lo que te queda',
    )!.amount;
    expect(stateTake + takeHome).toBeCloseTo(result.valueGenerated, 2);
  });

  it('spending allocation sums to totalToState (±1€)', () => {
    const result = calculate(baseInput);
    const topLevel = result.spendingAllocation.filter((a) => !a.parentCode);
    const sum = topLevel.reduce((acc, a) => acc + a.amount, 0);
    expect(Math.abs(sum - result.totalToState)).toBeLessThanOrEqual(1);
  });

  it('includes highlighted pension and debt items', () => {
    const result = calculate(baseInput);
    const highlighted = result.spendingAllocation.filter((a) => a.highlight);
    expect(highlighted.some((a) => a.code.startsWith('10.'))).toBe(true);
    expect(highlighted.some((a) => a.code === '01.7')).toBe(true);
  });
});
