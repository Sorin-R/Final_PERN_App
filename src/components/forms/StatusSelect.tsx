// This file handles StatusSelect.tsx logic.
import type { ApplicationStatus } from '../../types';

interface StatusSelectProps {
  value: ApplicationStatus;
  onChange: (value: ApplicationStatus) => void;
}

const OPTIONS: ApplicationStatus[] = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function StatusSelect({ value, onChange }: StatusSelectProps): JSX.Element {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value as ApplicationStatus)}>
      {OPTIONS.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}
