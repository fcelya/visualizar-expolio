import type { RegionCode } from '@/lib/data/types';
import type { CalculatorInput } from '@/lib/engine/types';

export const URL_PARAMS = {
  gross: 'g',
  region: 'r',
  children: 'c',
  joint: 'j',
  savings: 's',
  year: 'y',
} as const;

export const DEFAULT_INPUT: CalculatorInput = {
  grossAnnual: 30_000,
  region: 'MAD',
  children: 0,
  jointReturn: false,
  monthlySavings: 200,
};

export const LIMITS = {
  grossMin: 6_000,
  grossMax: 500_000,
  childrenMin: 0,
  childrenMax: 10,
  savingsMin: 0,
  savingsMax: 10_000,
} as const;

export const VALID_REGIONS: RegionCode[] = [
  'AND',
  'ARA',
  'AST',
  'BAL',
  'CAN',
  'CANT',
  'CYL',
  'CLM',
  'CAT',
  'EXT',
  'GAL',
  'MAD',
  'MUR',
  'RIO',
  'CVA',
  'CEU',
  'MEL',
  'PV',
  'NAV',
];
