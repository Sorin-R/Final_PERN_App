// This file handles sanitizeInput.js logic.
// This middleware removes dangerous object keys and null bytes.
const BLOCKED_KEYS = new Set(['__proto__', 'prototype', 'constructor']);

function sanitizeValue(value) {
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }

  if (value && typeof value === 'object') {
    const cleaned = {};

    for (const [key, nestedValue] of Object.entries(value)) {
      if (BLOCKED_KEYS.has(key)) {
        continue;
      }

      cleaned[key] = sanitizeValue(nestedValue);
    }

    return cleaned;
  }

  if (typeof value === 'string') {
    return value.replace(/\0/g, '');
  }

  return value;
}

export function sanitizeInput(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body);
  }

  return next();
}
