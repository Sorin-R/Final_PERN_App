// This file handles LoadingState.tsx logic.
interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = 'Loading...' }: LoadingStateProps): JSX.Element {
  return <div className="loading card">{message}</div>;
}
