import type { TaxParams } from '@/lib/data/types';

export function calculateConsumptionTaxes(
  netIncome: number,
  monthlySavings: number,
  taxParams: TaxParams,
): {
  consumption: number;
  vat: number;
  excise: number;
} {
  const annualSavings = monthlySavings * 12;
  const consumption = Math.max(0, netIncome - annualSavings);
  const vat = consumption * taxParams.consumption.vatEffectiveRate;
  const excise = consumption * taxParams.consumption.exciseEffectiveRate;

  return { consumption, vat, excise };
}
