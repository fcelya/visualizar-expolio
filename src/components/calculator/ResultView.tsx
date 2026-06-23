import { useEffect, useState } from 'react';
import { getRegionLabel } from '@/lib/data/regions';
import { calculate } from '@/lib/engine/calculate';
import type { CalculatorInput, CalculatorResult } from '@/lib/engine/types';
import {
  decodeInputFromLocation,
  DEFAULT_INPUT,
  encodeInputString,
  URL_PARAMS,
} from '@/lib/url';
import { GastoChart } from '../charts/GastoChart';
import { RecaudacionBreakdown } from '../charts/RecaudacionBreakdown';
import { ResultSummaryCards } from '../charts/ResultSummaryCards';
import { Button } from '../ui/Button';
import { formatCurrency, formatPercent } from '../ui/SourceLink';

function hasParams(search: string): boolean {
  const params = new URLSearchParams(
    search.startsWith('?') ? search.slice(1) : search,
  );
  return params.has(URL_PARAMS.gross) || params.has(URL_PARAMS.region);
}

export function ResultView() {
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasParams(window.location.search)) {
      window.location.replace(
        `/resultado?${encodeInputString(DEFAULT_INPUT)}`,
      );
      return;
    }
    const decoded = decodeInputFromLocation(window.location.search);
    setInput(decoded);
    setResult(calculate(decoded));
    setReady(true);
  }, []);

  async function copyUrl() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!ready || !result) {
    return (
      <p className="text-muted" role="status">
        Calculando…
      </p>
    );
  }

  const isForal = result.warnings.includes('foral');

  return (
    <div className="animate-rise space-y-16">
      {isForal && (
        <div
          className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-300"
          role="alert"
        >
          <strong>Aviso:</strong> {getRegionLabel(input.region)} tiene normativa
          foral propia. Este resultado usa una estimación aproximada (escala
          estatal duplicada) y no sustituye el cálculo foral real.
        </div>
      )}

      <header className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-widest text-muted">
          Resultado
        </p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          De los{' '}
          <span className="text-foreground">
            {formatCurrency(result.valueGenerated)}
          </span>{' '}
          que generas, el Estado recauda{' '}
          <span className="text-accent">
            {formatCurrency(result.totalToState)}
          </span>{' '}
          <span className="text-accent">
            ({formatPercent(result.effectiveRateOnValue)})
          </span>
        </h1>
        <p className="max-w-2xl text-muted">
          Estimación para {getRegionLabel(input.region)},{' '}
          {input.children === 0
            ? 'sin hijos a cargo'
            : `${input.children} hijo(s) a cargo`}
          , ahorrando {formatCurrency(input.monthlySavings)}/mes.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={copyUrl}>
            {copied ? '¡Copiado!' : 'Copiar enlace'}
          </Button>
          <a
            href="/calcular"
            className="inline-flex items-center rounded-lg border border-border bg-surface px-6 py-3 text-base font-semibold text-foreground transition-all hover:border-muted hover:bg-surface-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Modificar datos
          </a>
        </div>
      </header>

      <ResultSummaryCards result={result} />

      <section aria-labelledby="recaudacion-heading" className="space-y-6">
        <h2 id="recaudacion-heading" className="text-2xl font-bold">
          Cómo se reparte la recaudación
        </h2>
        <p className="text-muted">
          Así se divide el valor que generas entre cotizaciones, impuestos y lo
          que te queda en el bolsillo.
        </p>
        <RecaudacionBreakdown result={result} />
      </section>

      <section aria-labelledby="gasto-heading" className="space-y-6">
        <h2 id="gasto-heading" className="text-2xl font-bold">
          En qué se lo gasta
        </h2>
        <p className="text-muted">
          Tus {formatCurrency(result.totalToState)} se reparten proporcionalmente
          sobre el gasto público real del conjunto de las AAPP (COFOG 2024).
          Pasa el cursor sobre cada partida para ver su desglose.
        </p>
        <GastoChart
          allocation={result.spendingAllocation}
          totalToState={result.totalToState}
        />
      </section>

      <footer className="border-t border-border pt-8 text-sm text-muted">
        <p>
          Estimación divulgativa, no asesoramiento fiscal.{' '}
          <a href="/metodologia" className="underline hover:text-foreground">
            Metodología
          </a>{' '}
          ·{' '}
          <a href="/fuentes" className="underline hover:text-foreground">
            Fuentes
          </a>
        </p>
      </footer>
    </div>
  );
}
