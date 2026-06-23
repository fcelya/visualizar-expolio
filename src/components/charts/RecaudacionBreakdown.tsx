import { useState } from 'react';
import type { CalculatorResult } from '@/lib/engine/types';
import { formatCurrency, formatPercent } from '../ui/SourceLink';
import { AccessibleDataTable } from './AccessibleDataTable';

interface RecaudacionBreakdownProps {
  result: CalculatorResult;
}

const SEGMENT_COLORS: Record<string, string> = {
  'Cotización empresa': '#fb7185',
  'Cotización trabajador': '#f43f5e',
  IRPF: '#be123c',
  IVA: '#9f1239',
  'Impuestos especiales': '#7f1d2e',
  'Lo que te queda': '#34d399',
};

export function RecaudacionBreakdown({ result }: RecaudacionBreakdownProps) {
  const [active, setActive] = useState<string | null>(null);

  const segments = result.breakdown
    .filter((b) => b.amount > 0)
    .map((b) => ({
      ...b,
      pct: b.amount / result.valueGenerated,
      color: SEGMENT_COLORS[b.concept] ?? '#737373',
      isKept: b.concept === 'Lo que te queda',
    }));

  const tableData = result.breakdown.map((b) => ({
    concepto: b.concept,
    importe: formatCurrency(b.amount),
    porcentaje: formatPercent(b.amount / result.valueGenerated),
  }));

  return (
    <div className="space-y-6">
      <div
        className="flex h-14 w-full overflow-hidden rounded-xl border border-border"
        role="img"
        aria-label="Reparto del valor que generas entre cotizaciones, impuestos y lo que te queda"
      >
        {segments.map((seg) => (
          <button
            type="button"
            key={seg.concept}
            onMouseEnter={() => setActive(seg.concept)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(seg.concept)}
            onBlur={() => setActive(null)}
            className="bar-grow h-full border-r border-background/40 transition-opacity last:border-r-0 focus:outline-none"
            style={{
              width: `${seg.pct * 100}%`,
              backgroundColor: seg.color,
              opacity: active && active !== seg.concept ? 0.4 : 1,
            }}
            aria-label={`${seg.concept}: ${formatCurrency(seg.amount)} (${formatPercent(seg.pct)})`}
          />
        ))}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {segments.map((seg) => (
          <li
            key={seg.concept}
            onMouseEnter={() => setActive(seg.concept)}
            onMouseLeave={() => setActive(null)}
            className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${
              active === seg.concept
                ? 'border-muted bg-surface-hover'
                : 'border-border bg-surface'
            }`}
          >
            <span
              className="size-3 shrink-0 rounded-full"
              style={{ backgroundColor: seg.color }}
              aria-hidden="true"
            />
            <span className="flex-1 text-sm text-muted">{seg.concept}</span>
            <span className="text-right">
              <span
                className={`block text-sm font-semibold ${seg.isKept ? 'text-emerald-400' : 'text-foreground'}`}
              >
                {formatCurrency(seg.amount)}
              </span>
              <span className="block text-xs text-muted">
                {formatPercent(seg.pct)}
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
            caption="Tabla equivalente: reparto de la recaudación"
            columns={[
              { key: 'concepto', header: 'Concepto' },
              { key: 'importe', header: 'Importe' },
              { key: 'porcentaje', header: '% del valor generado' },
            ]}
            data={tableData}
            id="recaudacion-table"
          />
        </div>
      </details>
    </div>
  );
}
