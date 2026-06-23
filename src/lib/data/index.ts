import { spendingData2024 } from './2024/spending';
import { taxParams2025 } from './2025/tax-params';
import {
  spendingDataSchema,
  taxParamsSchema,
  type SpendingData,
  type TaxParams,
} from './types';

export * from './types';
export * from './regions';
export * from './sources';
export { taxParams2025 } from './2025/tax-params';
export { spendingData2024 } from './2024/spending';

const validatedTaxParams = taxParamsSchema.parse(taxParams2025);
const validatedSpendingData = spendingDataSchema.parse(spendingData2024);

export function getTaxParams(_year = 2025): TaxParams {
  return validatedTaxParams;
}

export function getSpendingData(_year = 2024): SpendingData {
  return validatedSpendingData;
}

export function getAllSources() {
  const ids = new Set<string>();
  const all = [
    ...validatedTaxParams.meta.sources,
    ...validatedSpendingData.meta.sources,
  ];
  return all.filter((s) => {
    if (ids.has(s.id)) return false;
    ids.add(s.id);
    return true;
  });
}
