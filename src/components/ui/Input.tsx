import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({ error, className = '', id, ...props }: InputProps) {
  return (
    <div>
      <input
        id={id}
        className={`w-full rounded-lg border bg-surface px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          error ? 'border-accent' : 'border-border hover:border-muted'
        } ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-accent" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
