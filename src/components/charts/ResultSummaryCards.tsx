import type { CalculatorResult } from '@/lib/engine/types';
import { formatCurrency, formatPercent } from '../ui/SourceLink';

interface ResultSummaryCardsProps {
  result: CalculatorResult;
}

export function ResultSummaryCards({ result }: ResultSummaryCardsProps) {
  const cards = [
    {
      label: 'Valor que generas',
      value: formatCurrency(result.valueGenerated),
      sub: 'Coste total para tu empresa (bruto + cotización empresa)',
      accent: false,
    },
    {
      label: 'Tu sueldo bruto',
      value: formatCurrency(result.valueGenerated - result.employerSS),
      sub: 'Salario bruto anual, antes de cotización trabajador e IRPF',
      accent: false,
    },
    {
      label: 'Lo que entra en tu cuenta',
      value: formatCurrency(result.netIncome),
      sub: 'Después de cotización trabajador e IRPF',
      accent: false,
    },
    {
      label: 'Lo que se queda el Estado',
      value: formatCurrency(result.totalToState),
      sub: `${formatPercent(result.effectiveRateOnValue)} de lo que generas`,
      accent: true,
    },
    {
      label: 'Lo que disfrutas tú',
      value: formatCurrency(result.takeHomeAfterConsumptionTax),
      sub: 'Tras IVA e impuestos especiales sobre tu consumo',
      accent: false,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((card) => (
        <article
          key={card.label}
          className={`rounded-xl border p-6 transition-all hover:-translate-y-0.5 ${
            card.accent
              ? 'border-accent/30 bg-accent-muted hover:border-accent/50'
              : 'border-border bg-surface hover:border-muted'
          }`}
        >
          <p className="mb-1 text-sm font-medium text-muted">{card.label}</p>
          <p
            className={`text-3xl font-bold tracking-tight tabular-nums md:text-4xl ${
              card.accent ? 'text-accent-strong' : 'text-foreground'
            }`}
          >
            {card.value}
          </p>
          <p className="mt-2 text-sm text-muted">{card.sub}</p>
        </article>
      ))}
    </div>
  );
}
