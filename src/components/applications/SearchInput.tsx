// This file handles SearchInput.tsx logic.
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps): JSX.Element {
  return (
    <label className="field">
      <span>Search</span>
      <input
        type="text"
        placeholder="Company or role"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
