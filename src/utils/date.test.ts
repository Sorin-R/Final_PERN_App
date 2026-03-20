// This file handles date.test.ts logic.
import { describe, expect, it } from 'vitest';
import { formatDate, getTodayIsoDate } from './date';

describe('date utils', () => {
  it('returns dash for empty value', () => {
    expect(formatDate('')).toBe('-');
  });

  it('returns input when value is not a valid date', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date');
  });

  it('formats a valid date in en-GB short format', () => {
    expect(formatDate('2026-03-20T12:00:00.000Z')).toBe('20 Mar 2026');
  });

  it('returns today in YYYY-MM-DD format', () => {
    expect(getTodayIsoDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
