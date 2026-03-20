// This file handles Button.tsx logic.
import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps): JSX.Element {
  return <button className={`btn btn-${variant} ${className}`.trim()} {...props} />;
}
