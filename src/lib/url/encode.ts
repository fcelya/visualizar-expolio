import type { CalculatorInput } from '@/lib/engine/types';
import { URL_PARAMS } from './constants';

export function encodeInput(input: CalculatorInput): URLSearchParams {
  const params = new URLSearchParams();
  params.set(URL_PARAMS.gross, String(Math.round(input.grossAnnual)));
  params.set(URL_PARAMS.region, input.region);
  params.set(URL_PARAMS.children, String(input.children));
  params.set(URL_PARAMS.joint, input.jointReturn ? '1' : '0');
  params.set(URL_PARAMS.savings, String(Math.round(input.monthlySavings)));
  return params;
}

export function encodeInputString(input: CalculatorInput): string {
  return encodeInput(input).toString();
}
