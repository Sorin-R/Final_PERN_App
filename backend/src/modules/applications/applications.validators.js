// This file handles applications.validators.js logic.
import { ApiError } from '../../utils/apiError.js';
import { sanitizeString } from '../../utils/sanitize.js';
import { APPLICATION_STATUSES } from './applicationStatus.js';

function isDateIso(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (_error) {
    return false;
  }
}

function toNullableNumber(input, fieldName) {
  if (input === undefined || input === null || input === '') {
    return null;
  }

  const value = Number(input);

  if (Number.isNaN(value) || value < 0) {
    throw new ApiError(400, 'VALIDATION_ERROR', `${fieldName} must be a positive number.`);
  }

  return value;
}

export function parseListFilters(query) {
  const filters = {
    status: null,
    search: '',
    date: ''
  };

  if (typeof query.status === 'string' && query.status.trim()) {
    const status = sanitizeString(query.status, { trim: true, allowNewlines: false });

    if (!APPLICATION_STATUSES.includes(status)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Status is invalid.');
    }

    filters.status = status;
  }

  if (typeof query.search === 'string') {
    filters.search = sanitizeString(query.search, { trim: true, allowNewlines: false });

    if (filters.search.length > 120) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Search text is too long.');
    }
  }

  if (typeof query.date === 'string' && query.date.trim()) {
    const date = sanitizeString(query.date, { trim: true, allowNewlines: false });

    if (!isDateIso(date)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Date must be in YYYY-MM-DD format.');
    }

    filters.date = date;
  }

  return filters;
}

export function normalizeApplicationPayload(body, { partial }) {
  const allowedKeys = new Set([
    'company',
    'role',
    'jobLink',
    'salaryMin',
    'salaryMax',
    'status',
    'dateApplied',
    'followUpDate',
    'notes'
  ]);

  const unknownKeys = Object.keys(body ?? {}).filter((key) => !allowedKeys.has(key));

  if (unknownKeys.length) {
    throw new ApiError(400, 'VALIDATION_ERROR', `Unexpected fields: ${unknownKeys.join(', ')}`);
  }

  const payload = {};
  const errors = [];

  function readString(key, { required = false, maxLength = null } = {}) {
    if (body[key] === undefined) {
      if (required && !partial) {
        errors.push(`${key} is required.`);
      }
      return;
    }

    if (typeof body[key] !== 'string') {
      errors.push(`${key} must be a string.`);
      return;
    }

    const value = sanitizeString(body[key], {
      trim: true,
      allowNewlines: key === 'notes'
    });

    if (required && !value) {
      errors.push(`${key} cannot be empty.`);
      return;
    }

    if (maxLength && value.length > maxLength) {
      errors.push(`${key} is too long.`);
      return;
    }

    payload[key] = value;
  }

  readString('company', { required: true, maxLength: 180 });
  readString('role', { required: true, maxLength: 180 });
  readString('jobLink', { maxLength: 2000 });
  readString('notes', { maxLength: 8000 });

  if (!partial && payload.notes === undefined) {
    payload.notes = '';
  }

  if (body.status !== undefined) {
    const status = sanitizeString(body.status, { trim: true, allowNewlines: false });

    if (!APPLICATION_STATUSES.includes(status)) {
      errors.push('status is invalid.');
    } else {
      payload.status = status;
    }
  } else if (!partial) {
    payload.status = 'Saved';
  }

  if (body.dateApplied !== undefined) {
    const dateApplied = sanitizeString(body.dateApplied, { trim: true, allowNewlines: false });

    if (!isDateIso(dateApplied)) {
      errors.push('dateApplied must be in YYYY-MM-DD format.');
    } else {
      payload.dateApplied = dateApplied;
    }
  } else if (!partial) {
    errors.push('dateApplied is required.');
  }

  if (body.followUpDate !== undefined) {
    if (body.followUpDate === '' || body.followUpDate === null) {
      payload.followUpDate = null;
    } else if (typeof body.followUpDate === 'string') {
      const followUpDate = sanitizeString(body.followUpDate, { trim: true, allowNewlines: false });

      if (isDateIso(followUpDate)) {
        payload.followUpDate = followUpDate;
      } else {
        errors.push('followUpDate must be in YYYY-MM-DD format.');
      }
    } else {
      errors.push('followUpDate must be in YYYY-MM-DD format.');
    }
  }

  try {
    if (body.salaryMin !== undefined || !partial) {
      payload.salaryMin = toNullableNumber(body.salaryMin, 'salaryMin');
    }

    if (body.salaryMax !== undefined || !partial) {
      payload.salaryMax = toNullableNumber(body.salaryMax, 'salaryMax');
    }
  } catch (error) {
    errors.push(error.message);
  }

  if (
    payload.salaryMin !== undefined &&
    payload.salaryMax !== undefined &&
    payload.salaryMin !== null &&
    payload.salaryMax !== null &&
    payload.salaryMin > payload.salaryMax
  ) {
    errors.push('salaryMin cannot be greater than salaryMax.');
  }

  if (payload.jobLink && !isHttpUrl(payload.jobLink)) {
    errors.push('jobLink must be a valid http or https URL.');
  }

  if (errors.length) {
    throw new ApiError(400, 'VALIDATION_ERROR', errors.join(' '));
  }

  return payload;
}
