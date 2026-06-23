import { useState } from 'react';
import type { SpendingAllocationItem } from '@/lib/engine/types';
import { formatCurrency, formatPercent } from '../ui/SourceLink';
import { AccessibleDataTable } from './AccessibleDataTable';

interface GastoChartProps {
  allocation: SpendingAllocationItem[];
}

function getTopLevel(allocation: SpendingAllocationItem[]) {
  return allocation.filter((a) => !a.parentCode);
}

function getSubfunctions(
  allocation: SpendingAllocationItem[],
  parentCode: string,
) {
  return allocation.filter((a) => a.parentCode === parentCode);
}

function getHighlightBadge(
  subs: SpendingAllocationItem[],
): string | null {
  const highlighted = subs.filter((s) => s.highlight);
  if (highlighted.length === 0) return null;
  if (highlighted.length === 1) return highlighted[0]!.name;
  return `incluye ${highlighted.map((s) => s.name.toLowerCase()).join(', ')}`;
}

export function GastoChart({ allocation }: GastoChartProps) {
  const [openCode, setOpenCode] = useState<string | null>(null);
  const topLevel = getTopLevel(allocation);
  const maxPct = Math.max(...topLevel.map((a) => a.pct), 0.0001);

  const tableData = topLevel.flatMap((item) => {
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
    <div className="space-y-8">
      <ul className="space-y-2">
        {topLevel.map((item) => {
          const subs = getSubfunctions(allocation, item.code);
          const isOpen = openCode === item.code;
          const highlightBadge = getHighlightBadge(subs);

          return (
            <li
              key={item.code}
              className={`overflow-hidden rounded-xl border transition-colors ${
                isOpen
                  ? 'border-muted bg-surface'
                  : 'border-border bg-surface hover:border-muted'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenCode((prev) => (prev === item.code ? null : item.code))
                }
                aria-expanded={isOpen}
                aria-controls={`gasto-detail-${item.code}`}
                className="flex w-full flex-col gap-2 px-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 font-medium text-foreground">
                    <svg
                      className={`size-4 shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.21 4.21a1 1 0 0 1 1.42 0l5 5a1 1 0 0 1 0 1.42l-5 5a1 1 0 0 1-1.42-1.42L11.59 10 7.21 5.62a1 1 0 0 1 0-1.41Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item.name}
                    {highlightBadge && (
                      <span className="rounded-full bg-accent-muted px-2 py-0.5 text-xs font-medium text-accent-strong">
                        {highlightBadge}
                      </span>
                    )}
                  </span>
                  <span className="text-right">
                    <span className="block font-semibold text-foreground tabular-nums">
                      {formatCurrency(item.amount)}
                    </span>
                    <span className="block text-xs text-muted tabular-nums">
                      {formatPercent(item.pct)}
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-hover">
                  <div
                    className="bar-grow h-full rounded-full bg-gradient-to-r from-accent to-accent-strong"
                    style={{ width: `${(item.pct / maxPct) * 100}%` }}
                  />
                </div>
              </button>

              {isOpen && (
                <div
                  id={`gasto-detail-${item.code}`}
                  className="animate-fade border-t border-border px-4 py-4 sm:px-5"
                >
                  {item.description && (
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  )}

                  {subs.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      <p className="text-xs font-medium uppercase tracking-widest text-muted">
                        Desglose por grupos COFOG
                      </p>
                      {subs.map((sub) => (
                        <div
                          key={sub.code}
                          className={`rounded-lg border p-3 ${
                            sub.highlight
                              ? 'border-accent/30 bg-accent-muted'
                              : 'border-border bg-background'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`text-sm font-medium ${
                                sub.highlight
                                  ? 'text-accent-strong'
                                  : 'text-foreground'
                              }`}
                            >
                              {sub.name}
                            </span>
                            <span className="text-right">
                              <span className="block text-sm font-semibold text-foreground tabular-nums">
                                {formatCurrency(sub.amount)}
                              </span>
                              <span className="block text-xs text-muted tabular-nums">
                                {formatPercent(sub.pct)}
                              </span>
                            </span>
                          </div>
                          {sub.description && (
                            <p className="mt-2 text-sm leading-relaxed text-muted">
                              {sub.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              )}
            </li>
          );
        })}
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
