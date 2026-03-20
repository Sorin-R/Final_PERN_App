// This file handles EmptyState.tsx logic.
interface EmptyStateProps {
  message: string;
}

export default function EmptyState({ message }: EmptyStateProps): JSX.Element {
  return <div className="empty card">{message}</div>;
}
