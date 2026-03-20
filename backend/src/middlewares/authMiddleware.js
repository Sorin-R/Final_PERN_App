// This file handles authMiddleware.js logic.
import { pool } from '../db/pool.js';
import { ApiError } from '../utils/apiError.js';
import { verifyAccessToken } from '../utils/jwt.js';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function requireAuth(req, _res, next) {
  const authHeader = req.headers.authorization ?? '';
  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(new ApiError(401, 'UNAUTHORIZED', 'Missing or invalid Authorization header.'));
  }

  if (token.length > 2000) {
    return next(new ApiError(401, 'UNAUTHORIZED', 'Authorization token is too long.'));
  }

  try {
    const decoded = verifyAccessToken(token);
    const userId = decoded.sub;

    if (!userId || !UUID_REGEX.test(userId)) {
      return next(new ApiError(401, 'UNAUTHORIZED', 'Invalid token payload.'));
    }

    const query = `
      SELECT id, name, email, created_at, updated_at
      FROM users
      WHERE id = $1
      LIMIT 1
    `;

    const result = await pool.query(query, [userId]);

    if (!result.rows.length) {
      return next(new ApiError(401, 'UNAUTHORIZED', 'User not found for this token.'));
    }

    // We attach user to req for all next handlers.
    req.user = result.rows[0];
    return next();
  } catch (_error) {
    return next(new ApiError(401, 'UNAUTHORIZED', 'Token is invalid or expired.'));
  }
}
