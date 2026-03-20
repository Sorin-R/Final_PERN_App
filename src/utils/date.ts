// This file handles date.ts logic.
/**
 * This helper formats an ISO date string to a short readable date.
 * If the value is empty, we return a dash to keep UI stable.
 */
export function formatDate(value: string): string {
  if (!value) {
    return '-';
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * We use this value for <input type="date"> defaults.
 */
export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}
