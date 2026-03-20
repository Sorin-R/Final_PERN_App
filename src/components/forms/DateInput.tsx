// This file handles DateInput.tsx logic.
import type { InputHTMLAttributes } from 'react';

type DateInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function DateInput(props: DateInputProps): JSX.Element {
  return <input type="date" {...props} />;
}
