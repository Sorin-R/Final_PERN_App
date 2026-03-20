// This file handles TextInput.tsx logic.
import type { InputHTMLAttributes } from 'react';

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function TextInput(props: TextInputProps): JSX.Element {
  return <input type="text" {...props} />;
}
