import type { SpendingData } from '@/lib/data/types';
import type { SpendingAllocationItem } from './types';

export function allocateSpending(
  totalToState: number,
  spending: SpendingData,
): SpendingAllocationItem[] {
  const allocation: SpendingAllocationItem[] = [];

  for (const fn of spending.functions) {
    const pct = fn.amount / spending.total;
    allocation.push({
      code: fn.code,
      name: fn.name,
      amount: totalToState * pct,
      pct,
      highlight: fn.highlight,
      description: fn.description,
    });

    if (fn.subfunctions) {
      for (const sub of fn.subfunctions) {
        const subPct = sub.amount / spending.total;
        allocation.push({
          code: sub.code,
          name: sub.name,
          amount: totalToState * subPct,
          pct: subPct,
          highlight: sub.highlight,
          parentCode: fn.code,
          description: sub.description,
        });
      }
    }
  }

  return allocation;
}

export function getHighlightedAllocations(
  allocation: SpendingAllocationItem[],
): SpendingAllocationItem[] {
  return allocation.filter((item) => item.highlight);
}
