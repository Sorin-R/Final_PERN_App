// This file handles Card.tsx logic.
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps): JSX.Element {
  return <section className={`card ${className}`.trim()}>{children}</section>;
}
