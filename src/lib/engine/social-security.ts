import type { SSRates, TaxParams } from '@/lib/data/types';
import { sumRates } from './brackets';

export function getContributionBase(
  grossAnnual: number,
  taxParams: TaxParams,
): number {
  const { minAnnualBase, maxAnnualBase } = taxParams.socialSecurity;
  return Math.min(Math.max(grossAnnual, minAnnualBase), maxAnnualBase);
}

function totalSSRate(rates: SSRates): number {
  return sumRates(rates);
}

export function calculateSocialSecurity(
  grossAnnual: number,
  taxParams: TaxParams,
): { base: number; employerSS: number; employeeSS: number } {
  const base = getContributionBase(grossAnnual, taxParams);
  const { employer, employee, atEpDefaultRate } = taxParams.socialSecurity;

  const employerRate = totalSSRate(employer) + atEpDefaultRate;
  const employeeRate = totalSSRate(employee);

  return {
    base,
    employerSS: base * employerRate,
    employeeSS: base * employeeRate,
  };
}

export function calculateValueGenerated(
  grossAnnual: number,
  employerSS: number,
): number {
  return grossAnnual + employerSS;
}
