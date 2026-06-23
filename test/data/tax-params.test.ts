import { describe, expect, it } from 'vitest';
import { getTaxParams, REGION_CODES } from '@/lib/data';

describe('TaxParams 2025', () => {
  it('validates with Zod', () => {
    const params = getTaxParams();
    expect(params.year).toBe(2025);
  });

  it('has exactly 19 RegionCode keys in regionalScales', () => {
    const params = getTaxParams();
    const keys = Object.keys(params.irpf.regionalScales).sort();
    expect(keys).toHaveLength(19);
    expect(keys).toEqual([...REGION_CODES].sort());
  });

  it('has progressive state scale brackets', () => {
    const params = getTaxParams();
    const last = params.irpf.stateScale.at(-1);
    expect(last?.upTo).toBeNull();
    expect(last?.rate).toBeGreaterThan(0);
  });
});
