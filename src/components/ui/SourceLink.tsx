import type { ReactNode } from 'react';
import type { SourceRef } from '@/lib/data/types';

interface SourceLinkProps {
  sourceId: string;
  sources: SourceRef[];
  children: ReactNode;
}

export function SourceLink({ sourceId, sources, children }: SourceLinkProps) {
  const source = sources.find((s) => s.id === sourceId);
  if (!source) return <>{children}</>;

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-border underline-offset-2 transition-colors hover:decoration-accent"
      title={`${source.title} (${source.referenceYear})`}
    >
      {children}
    </a>
  );
}

const groupedFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
  useGrouping: true,
});

// Formato "#,##0": miles con coma, sin decimales.
export function formatNumber(amount: number): string {
  return groupedFormatter.format(Math.round(amount));
}

export function formatCurrency(amount: number): string {
  return `${formatNumber(amount)} €`;
}

export function formatPercent(ratio: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format(ratio);
}
