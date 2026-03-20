// This file handles StatusFilter.tsx logic.
import type { StatusFilterValue } from '../../types';

interface StatusFilterProps {
  value: StatusFilterValue;
  onChange: (value: StatusFilterValue) => void;
}

const OPTIONS: StatusFilterValue[] = ['All', 'Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function StatusFilter({ value, onChange }: StatusFilterProps): JSX.Element {
  return (
    <label className="field">
      <span>Status</span>
      <select value={value} onChange={(event) => onChange(event.target.value as StatusFilterValue)}>
        {OPTIONS.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </label>
  );
}
