import { getSpendingData, getTaxParams, isForalRegion } from '@/lib/data';
import { calculateConsumptionTaxes } from './consumption';
import { calculateIrpf } from './irpf';
import {
  calculateSocialSecurity,
  calculateValueGenerated,
} from './social-security';
import { allocateSpending } from './spending-allocation';
import type { CalculatorInput, CalculatorResult } from './types';

export function calculate(input: CalculatorInput): CalculatorResult {
  const taxParams = getTaxParams();
  const spending = getSpendingData();

  const { employerSS, employeeSS } = calculateSocialSecurity(
    input.grossAnnual,
    taxParams,
  );
  const valueGenerated = calculateValueGenerated(
    input.grossAnnual,
    employerSS,
  );

  const irpf = calculateIrpf(
    input.grossAnnual,
    employeeSS,
    input.region,
    input.children,
    input.jointReturn,
    taxParams,
  );

  const netIncome = input.grossAnnual - employeeSS - irpf;

  const { consumption, vat, excise } = calculateConsumptionTaxes(
    netIncome,
    input.monthlySavings,
    taxParams,
  );

  const totalToState = employerSS + employeeSS + irpf + vat + excise;
  const effectiveRateOnValue =
    valueGenerated > 0 ? totalToState / valueGenerated : 0;
  const takeHomeAfterConsumptionTax = netIncome - vat - excise;

  const breakdown = [
    { concept: 'Cotización empresa', amount: employerSS },
    { concept: 'Cotización trabajador', amount: employeeSS },
    { concept: 'IRPF', amount: irpf },
    { concept: 'IVA', amount: vat },
    { concept: 'Impuestos especiales', amount: excise },
    {
      concept: 'Lo que te queda',
      amount: takeHomeAfterConsumptionTax,
    },
  ];

  const warnings: string[] = [];
  if (isForalRegion(input.region)) {
    warnings.push('foral');
  }

  return {
    valueGenerated,
    employerSS,
    employeeSS,
    irpf,
    netIncome,
    consumption,
    vat,
    excise,
    totalToState,
    effectiveRateOnValue,
    takeHomeAfterConsumptionTax,
    breakdown,
    spendingAllocation: allocateSpending(totalToState, spending),
    warnings,
  };
}

export * from './types';
