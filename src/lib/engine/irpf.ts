import type { RegionCode, TaxBracket, TaxParams, WorkIncomeReductionParams } from '@/lib/data/types';
import { applyBrackets } from './brackets';

function workIncomeReduction(
  netEmploymentIncome: number,
  params: WorkIncomeReductionParams,
): number {
  if (netEmploymentIncome <= 0) return 0;

  const {
    tier1Limit,
    tier1Amount,
    tier2Limit,
    tier2Coefficient,
    tier3Limit,
    tier3Amount,
    tier4Coefficient,
  } = params;

  if (netEmploymentIncome <= tier1Limit) {
    return tier1Amount;
  }

  if (netEmploymentIncome <= tier2Limit) {
    return tier1Amount - tier2Coefficient * (netEmploymentIncome - tier1Limit);
  }

  if (netEmploymentIncome <= tier3Limit) {
    return tier3Amount;
  }

  return Math.max(
    0,
    tier3Amount - tier4Coefficient * (netEmploymentIncome - tier3Limit),
  );
}

function familyMinimum(
  taxParams: TaxParams,
  children: number,
  _jointReturn: boolean,
): number {
  let minimum = taxParams.irpf.personalMinimum;

  for (let i = 0; i < children; i++) {
    const childMinimum =
      taxParams.irpf.childMinimums[Math.min(i, taxParams.irpf.childMinimums.length - 1)];
    minimum += childMinimum;
  }

  return minimum;
}

export function calculateIrpf(
  grossAnnual: number,
  employeeSS: number,
  region: RegionCode,
  children: number,
  jointReturn: boolean,
  taxParams: TaxParams,
): number {
  const grossEmploymentIncome = grossAnnual;
  const netEmploymentIncome =
    grossEmploymentIncome -
    employeeSS -
    taxParams.irpf.otherDeductibleExpenses;

  const reduction = workIncomeReduction(
    netEmploymentIncome,
    taxParams.irpf.workIncomeReduction,
  );

  const taxableBase = Math.max(0, netEmploymentIncome - reduction);
  const regionalScale: TaxBracket[] =
    taxParams.irpf.regionalScales[region] ?? taxParams.irpf.stateScale;

  const stateQuota = applyBrackets(taxableBase, taxParams.irpf.stateScale);
  const regionalQuota = applyBrackets(taxableBase, regionalScale);
  const fullQuota = stateQuota + regionalQuota;

  const minimum = familyMinimum(taxParams, children, jointReturn);
  const minimumStateQuota = applyBrackets(minimum, taxParams.irpf.stateScale);
  const minimumRegionalQuota = applyBrackets(minimum, regionalScale);
  const minimumQuota = minimumStateQuota + minimumRegionalQuota;

  return Math.max(0, fullQuota - minimumQuota);
}
