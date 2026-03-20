// This file handles requireJson.js logic.
import { ApiError } from '../utils/apiError.js';

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH']);

export function requireJsonForWrite(req, _res, next) {
  if (!WRITE_METHODS.has(req.method)) {
    return next();
  }

  const contentLength = Number(req.headers['content-length'] ?? '0');
  const hasStreamingBody = typeof req.headers['transfer-encoding'] === 'string';
  const hasBody = contentLength > 0 || hasStreamingBody;

  // If there is no body at all, we do not force Content-Type.
  if (!hasBody) {
    return next();
  }

  if (!req.is('application/json')) {
    return next(new ApiError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Content-Type must be application/json.'));
  }

  return next();
}
