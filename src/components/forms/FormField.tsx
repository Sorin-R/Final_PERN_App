// This file handles FormField.tsx logic.
import type { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}

export default function FormField({
  label,
  required = false,
  error,
  className = '',
  children
}: FormFieldProps): JSX.Element {
  return (
    <label className={`field ${className}`.trim()}>
      <span>
        {label}
        {required ? ' *' : ''}
      </span>
      {children}
      {error ? <small>{error}</small> : null}
    </label>
  );
}
