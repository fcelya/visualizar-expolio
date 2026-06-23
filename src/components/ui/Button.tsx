import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 active:scale-[0.98]';
  const variants = {
    primary:
      'bg-accent text-white shadow-lg shadow-accent/20 hover:bg-accent-strong hover:shadow-accent/30 focus-visible:outline-accent',
    secondary:
      'border border-border bg-surface text-foreground hover:bg-surface-hover hover:border-muted focus-visible:outline-accent',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
