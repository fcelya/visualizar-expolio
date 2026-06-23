import { regionCodeSchema, type RegionCode } from '@/lib/data/types';
import type { CalculatorInput } from '@/lib/engine/types';
import { DEFAULT_INPUT, LIMITS, URL_PARAMS, VALID_REGIONS } from './constants';

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function parseRegion(value: string | null): RegionCode {
  if (!value) return DEFAULT_INPUT.region;
  const upper = value.toUpperCase();
  if (VALID_REGIONS.includes(upper as RegionCode)) {
    const parsed = regionCodeSchema.safeParse(upper);
    if (parsed.success) return parsed.data;
  }
  return DEFAULT_INPUT.region;
}

function parseNumber(
  value: string | null,
  fallback: number,
  min: number,
  max: number,
): number {
  if (!value) return fallback;
  const num = Number(value);
  if (Number.isNaN(num)) return fallback;
  return clamp(num, min, max);
}

export function decodeInput(
  params: URLSearchParams | Record<string, string>,
): CalculatorInput {
  const searchParams =
    params instanceof URLSearchParams
      ? params
      : new URLSearchParams(params);

  return {
    grossAnnual: parseNumber(
      searchParams.get(URL_PARAMS.gross),
      DEFAULT_INPUT.grossAnnual,
      LIMITS.grossMin,
      LIMITS.grossMax,
    ),
    region: parseRegion(searchParams.get(URL_PARAMS.region)),
    children: parseNumber(
      searchParams.get(URL_PARAMS.children),
      DEFAULT_INPUT.children,
      LIMITS.childrenMin,
      LIMITS.childrenMax,
    ),
    jointReturn: searchParams.get(URL_PARAMS.joint) === '1',
    monthlySavings: parseNumber(
      searchParams.get(URL_PARAMS.savings),
      DEFAULT_INPUT.monthlySavings,
      LIMITS.savingsMin,
      LIMITS.savingsMax,
    ),
  };
}

export function decodeInputFromLocation(search: string): CalculatorInput {
  return decodeInput(new URLSearchParams(search.startsWith('?') ? search.slice(1) : search));
}
