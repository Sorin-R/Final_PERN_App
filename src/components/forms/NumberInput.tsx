// This file handles NumberInput.tsx logic.
import type { InputHTMLAttributes } from 'react';

type NumberInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function NumberInput(props: NumberInputProps): JSX.Element {
  return <input type="number" {...props} />;
}
