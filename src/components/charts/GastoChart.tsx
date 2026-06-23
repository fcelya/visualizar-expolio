import { useMemo, useState } from 'react';
import type { SpendingAllocationItem } from '@/lib/engine/types';
import { formatCurrency, formatPercent } from '../ui/SourceLink';
import { AccessibleDataTable } from './AccessibleDataTable';

interface GastoChartProps {
  allocation: SpendingAllocationItem[];
  totalToState: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  '10': '#fb7185',
  '07': '#f472b6',
  '01': '#e879f9',
  '04': '#c084fc',
  '09': '#a78bfa',
  '03': '#818cf8',
  '08': '#6366f1',
  '05': '#4f46e5',
  '02': '#4338ca',
  '06': '#3730a3',
};

function getTopLevel(allocation: SpendingAllocationItem[]) {
  return allocation
    .filter((a) => !a.parentCode)
    .sort((a, b) => b.amount - a.amount);
}

function getSubfunctions(
  allocation: SpendingAllocationItem[],
  parentCode: string,
) {
  return allocation
    .filter((a) => a.parentCode === parentCode)
    .sort((a, b) => b.amount - a.amount);
}

export function GastoChart({ allocation, totalToState }: GastoChartProps) {
  const [activeCode, setActiveCode] = useState<string | null>(null);

  const categories = useMemo(() => getTopLevel(allocation), [allocation]);

  const activeCategory = categories.find((c) => c.code === activeCode) ?? null;
  const activeSubs = activeCategory
    ? getSubfunctions(allocation, activeCategory.code)
    : [];

  const tableData = categories.flatMap((item) => {
    const subs = getSubfunctions(allocation, item.code);
    const rows = [
      {
        funcion: item.name,
        importe: formatCurrency(item.amount),
        porcentaje: formatPercent(item.pct),
      },
    ];
    for (const sub of subs) {
      rows.push({
        funcion: `↳ ${sub.name}`,
        importe: formatCurrency(sub.amount),
        porcentaje: formatPercent(sub.pct),
      });
    }
    return rows;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-surface px-5 py-4">
        <p className="text-sm font-medium uppercase tracking-widest text-muted">
          Tu aportación al gasto público
        </p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-foreground">
          {formatCurrency(totalToState)}
        </p>
      </div>

      <div
        className="flex h-16 w-full overflow-hidden rounded-xl border border-border"
        role="img"
        aria-label="Reparto de tu aportación por función de gasto público"
      >
        {categories.map((cat) => (
          <button
            type="button"
            key={cat.code}
            onMouseEnter={() => setActiveCode(cat.code)}
            onMouseLeave={() => setActiveCode(null)}
            onFocus={() => setActiveCode(cat.code)}
            onBlur={() => setActiveCode(null)}
            onClick={() =>
              setActiveCode((prev) => (prev === cat.code ? null : cat.code))
            }
            className="bar-grow h-full min-w-px border-r border-background/40 transition-opacity last:border-r-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            style={{
              width: `${cat.pct * 100}%`,
              backgroundColor: CATEGORY_COLORS[cat.code] ?? '#737373',
              opacity: activeCode && activeCode !== cat.code ? 0.35 : 1,
            }}
            aria-label={`${cat.name}: ${formatCurrency(cat.amount)} (${formatPercent(cat.pct)})`}
          />
        ))}
      </div>

      {activeCategory && activeSubs.length > 0 && (
        <div
          className="animate-fade rounded-xl border border-border bg-surface p-4 sm:p-5"
          role="region"
          aria-label={`Desglose de ${activeCategory.name}`}
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
              <span
                className="size-3 shrink-0 rounded-full"
                style={{
                  backgroundColor: CATEGORY_COLORS[activeCategory.code] ?? '#737373',
                }}
                aria-hidden="true"
              />
              {activeCategory.name}
            </h3>
            <span className="text-right">
              <span className="font-semibold tabular-nums text-foreground">
                {formatCurrency(activeCategory.amount)}
              </span>
              <span className="ml-2 text-sm text-muted tabular-nums">
                {formatPercent(activeCategory.pct)}
              </span>
            </span>
          </div>

          <ul className="space-y-2">
            {activeSubs.map((sub) => {
              const subShareOfCategory =
                activeCategory.amount > 0
                  ? sub.amount / activeCategory.amount
                  : 0;

              return (
                <li key={sub.code}>
                  <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                    <span className="text-foreground">{sub.name}</span>
                    <span className="shrink-0 text-right tabular-nums">
                      <span className="font-medium text-foreground">
                        {formatCurrency(sub.amount)}
                      </span>
                      <span className="ml-2 text-xs text-muted">
                        {formatPercent(sub.pct)}
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-hover">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent/70 to-accent"
                      style={{ width: `${subShareOfCategory * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {categories.map((cat) => (
          <li
            key={cat.code}
            onMouseEnter={() => setActiveCode(cat.code)}
            onMouseLeave={() => setActiveCode(null)}
            onClick={() =>
              setActiveCode((prev) => (prev === cat.code ? null : cat.code))
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveCode((prev) => (prev === cat.code ? null : cat.code));
              }
            }}
            role="button"
            tabIndex={0}
            className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${
              activeCode === cat.code
                ? 'border-muted bg-surface-hover'
                : 'border-border bg-surface'
            }`}
          >
            <span
              className="size-3 shrink-0 rounded-full"
              style={{ backgroundColor: CATEGORY_COLORS[cat.code] ?? '#737373' }}
              aria-hidden="true"
            />
            <span className="flex-1 text-sm text-muted">{cat.name}</span>
            <span className="text-right">
              <span className="block text-sm font-semibold text-foreground tabular-nums">
                {formatCurrency(cat.amount)}
              </span>
              <span className="block text-xs text-muted tabular-nums">
                {formatPercent(cat.pct)}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <details className="group">
        <summary className="cursor-pointer text-sm text-muted transition-colors hover:text-foreground">
          Ver tabla de datos
        </summary>
        <div className="mt-4">
          <AccessibleDataTable
            caption="Tabla equivalente: desglose de gasto COFOG"
            columns={[
              { key: 'funcion', header: 'Función' },
              { key: 'importe', header: 'Tu aportación (€)' },
              { key: 'porcentaje', header: '% del total' },
            ]}
            data={tableData}
            id="gasto-table"
          />
        </div>
      </details>
    </div>
  );
}
