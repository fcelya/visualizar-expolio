import type { RegionCode } from '@/lib/data/types';

export interface CalculatorInput {
  grossAnnual: number;
  region: RegionCode;
  children: number;
  jointReturn: boolean;
  monthlySavings: number;
  contractType?: 'indefinido' | 'temporal';
}

export interface SpendingAllocationItem {
  code: string;
  name: string;
  amount: number;
  pct: number;
  highlight?: boolean;
  parentCode?: string;
  description?: string;
}

export interface CalculatorResult {
  valueGenerated: number;
  employerSS: number;
  employeeSS: number;
  irpf: number;
  netIncome: number;
  consumption: number;
  vat: number;
  excise: number;
  totalToState: number;
  effectiveRateOnValue: number;
  takeHomeAfterConsumptionTax: number;
  breakdown: { concept: string; amount: number }[];
  spendingAllocation: SpendingAllocationItem[];
  warnings: string[];
}
