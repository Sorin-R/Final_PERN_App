// This file handles NotesTextarea.tsx logic.
import type { TextareaHTMLAttributes } from 'react';

type NotesTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function NotesTextarea(props: NotesTextareaProps): JSX.Element {
  return <textarea {...props} />;
}
