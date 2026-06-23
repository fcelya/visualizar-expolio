import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
}

export function Select({ error, className = '', id, children, ...props }: SelectProps) {
  return (
    <div>
      <select
        id={id}
        className={`w-full rounded-lg border bg-surface px-4 py-3 text-base text-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          error ? 'border-accent' : 'border-border hover:border-muted'
        } ${className}`}
        aria-invalid={error ? true : undefined}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1 text-sm text-accent" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
