// This file handles FilterBar.tsx logic.
import type { ApplicationsFilters } from '../../types';
import Button from '../ui/Button';
import DateFilter from './DateFilter';
import SearchInput from './SearchInput';
import StatusFilter from './StatusFilter';

interface FilterBarProps {
  filters: ApplicationsFilters;
  onChange: (next: Partial<ApplicationsFilters>) => void;
  onClear: () => void;
}

export default function FilterBar({ filters, onChange, onClear }: FilterBarProps): JSX.Element {
  return (
    <div className="filter-bar card">
      <StatusFilter value={filters.status} onChange={(status) => onChange({ status })} />
      <SearchInput value={filters.search} onChange={(search) => onChange({ search })} />
      <DateFilter value={filters.date} onChange={(date) => onChange({ date })} />
      <div>
        <Button type="button" variant="secondary" onClick={onClear}>
          Clear Filters
        </Button>
      </div>
    </div>
  );
}
