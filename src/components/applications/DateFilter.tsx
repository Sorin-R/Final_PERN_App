// This file handles DateFilter.tsx logic.
interface DateFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function DateFilter({ value, onChange }: DateFilterProps): JSX.Element {
  return (
    <label className="field">
      <span>Date Applied</span>
      <input type="date" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
