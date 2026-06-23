import type { LabelHTMLAttributes } from 'react';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({
  children,
  required,
  className = '',
  ...props
}: LabelProps) {
  return (
    <label
      className={`mb-2 block text-sm font-medium text-foreground ${className}`}
      {...props}
    >
      {children}
      {required && (
        <span className="text-accent" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  );
}
