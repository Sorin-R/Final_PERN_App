// This file handles sanitize.js logic.
// This helper cleans user text before validation/storage.
export function sanitizeString(value, options = {}) {
  const { trim = true, allowNewlines = false } = options;

  if (typeof value !== 'string') {
    return '';
  }

  let next = value.normalize('NFKC');

  // Remove null bytes and unsafe control characters.
  const controlPattern = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;

  next = next.replace(controlPattern, '');

  if (trim) {
    next = next.trim();
  }

  return next;
}
