// This file handles errorHandler.js logic.
import { env } from '../config/env.js';

const PG_ERROR_MAP = {
  '22P02': { status: 400, code: 'VALIDATION_ERROR', message: 'Invalid input format.' },
  '23502': { status: 400, code: 'VALIDATION_ERROR', message: 'Missing required field.' },
  '23503': { status: 400, code: 'FOREIGN_KEY_ERROR', message: 'Invalid relation reference.' },
  '23505': { status: 409, code: 'CONFLICT', message: 'This record already exists.' },
  '23514': { status: 400, code: 'CHECK_VIOLATION', message: 'Data failed validation rules.' }
};

export function errorHandler(error, _req, res, _next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Request body is not valid JSON.'
      }
    });
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request body is too large.'
      }
    });
  }

  if (error.code && PG_ERROR_MAP[error.code]) {
    const mapped = PG_ERROR_MAP[error.code];

    return res.status(mapped.status).json({
      error: {
        code: mapped.code,
        message: mapped.message
      }
    });
  }

  const status = error.status ?? 500;
  const code = error.code ?? 'INTERNAL_ERROR';
  const message =
    status >= 500 && env.NODE_ENV === 'production'
      ? 'Something went wrong.'
      : error.message ?? 'Something went wrong.';

  if (status >= 500) {
    console.error('[server-error]', error);
  }

  res.status(status).json({
    error: {
      code,
      message
    }
  });
}
