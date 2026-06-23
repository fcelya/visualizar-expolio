import { describe, expect, it } from 'vitest';
import { getSpendingData } from '@/lib/data';

describe('SpendingData 2024', () => {
  it('validates with Zod', () => {
    const data = getSpendingData();
    expect(data.year).toBe(2024);
    expect(data.functions).toHaveLength(10);
  });

  it('functions sum exactly to total', () => {
    const data = getSpendingData();
    const sum = data.functions.reduce((acc, f) => acc + f.amount, 0);
    expect(sum).toBe(data.total);
  });

  it('each division has subfunctions that sum to its amount', () => {
    const data = getSpendingData();
    for (const fn of data.functions) {
      expect(fn.subfunctions?.length).toBeGreaterThan(0);
      const subSum = fn.subfunctions!.reduce((acc, s) => acc + s.amount, 0);
      expect(Math.abs(subSum - fn.amount)).toBeLessThanOrEqual(1);
    }
  });

  it('has highlighted subfunctions for pensions and debt interest', () => {
    const data = getSpendingData();
    const social = data.functions.find((f) => f.code === '10');
    const general = data.functions.find((f) => f.code === '01');

    const pensionCodes = social?.subfunctions
      ?.filter((s) => s.highlight)
      .map((s) => s.code);
    expect(pensionCodes).toContain('10.2');
    expect(pensionCodes).toContain('10.3');

    const debt = general?.subfunctions?.find((s) => s.code === '01.7');
    expect(debt?.highlight).toBe(true);
    expect(debt?.amount).toBe(39_644);
  });

  it('education has group-level breakdown including primary and secondary', () => {
    const data = getSpendingData();
    const education = data.functions.find((f) => f.code === '09');
    const primary = education?.subfunctions?.find((s) => s.code === '09.1');
    const secondary = education?.subfunctions?.find((s) => s.code === '09.2');

    expect(primary?.amount).toBe(24_586);
    expect(secondary?.amount).toBe(25_638);
  });
});
