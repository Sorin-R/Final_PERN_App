// This file handles useApplicationFilters.ts logic.
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ApplicationsFilters, StatusFilterValue } from '../types';

const VALID_STATUS: StatusFilterValue[] = ['All', 'Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

function parseStatus(raw: string | null): StatusFilterValue {
  if (raw && VALID_STATUS.includes(raw as StatusFilterValue)) {
    return raw as StatusFilterValue;
  }

  return 'All';
}

export function useApplicationFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<ApplicationsFilters>(
    () => ({
      status: parseStatus(searchParams.get('status')),
      search: searchParams.get('search') ?? '',
      date: searchParams.get('date') ?? ''
    }),
    [searchParams]
  );

  function updateFilters(next: Partial<ApplicationsFilters>): void {
    // We create a new object, then remove empty values for cleaner URL.
    const merged: ApplicationsFilters = {
      ...filters,
      ...next
    };

    const params = new URLSearchParams();

    if (merged.status !== 'All') {
      params.set('status', merged.status);
    }

    if (merged.search.trim()) {
      params.set('search', merged.search.trim());
    }

    if (merged.date) {
      params.set('date', merged.date);
    }

    setSearchParams(params, { replace: true });
  }

  function clearFilters(): void {
    setSearchParams({}, { replace: true });
  }

  return {
    filters,
    updateFilters,
    clearFilters
  };
}
