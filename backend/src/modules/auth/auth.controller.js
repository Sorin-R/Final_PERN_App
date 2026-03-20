// This file handles auth.controller.js logic.
import bcrypt from 'bcryptjs';
import { ApiError } from '../../utils/apiError.js';
import { createAccessToken } from '../../utils/jwt.js';
import { sanitizeString } from '../../utils/sanitize.js';
import { createUser, findAuthUserByEmail, findPublicUserById } from './auth.repository.js';

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function assertAllowedKeys(body, allowedKeys) {
  const unknownKeys = Object.keys(body ?? {}).filter((key) => !allowedKeys.has(key));

  if (unknownKeys.length) {
    throw new ApiError(400, 'VALIDATION_ERROR', `Unexpected fields: ${unknownKeys.join(', ')}`);
  }
}

function buildAuthPayload(user) {
  const token = createAccessToken({
    sub: user.id,
    email: user.email
  });

  return {
    token,
    user
  };
}

export async function register(req, res) {
  assertAllowedKeys(req.body, new Set(['name', 'email', 'password']));

  const name = sanitizeString(req.body.name, { trim: true, allowNewlines: false });
  const email = sanitizeString(req.body.email, { trim: true, allowNewlines: false }).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!name || name.length < 2) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Name must be at least 2 characters.');
  }

  if (name.length > 120) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Name is too long.');
  }

  if (!email || !isEmail(email)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Please provide a valid email.');
  }

  if (email.length > 255) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Email is too long.');
  }

  if (!password || password.length < 8) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Password must be at least 8 characters.');
  }

  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Password must include letters and numbers.');
  }

  if (Buffer.byteLength(password, 'utf8') > 72) {
    // bcrypt ignores bytes after 72, so we block very long passwords.
    throw new ApiError(400, 'VALIDATION_ERROR', 'Password is too long.');
  }

  const existingUser = await findAuthUserByEmail(email);

  if (existingUser) {
    throw new ApiError(409, 'EMAIL_EXISTS', 'This email is already registered.');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, passwordHash });

  res.status(201).json({
    data: buildAuthPayload(user)
  });
}

export async function login(req, res) {
  assertAllowedKeys(req.body, new Set(['email', 'password']));

  const email = sanitizeString(req.body.email, { trim: true, allowNewlines: false }).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Email and password are required.');
  }

  if (!isEmail(email)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Please provide a valid email.');
  }

  const user = await findAuthUserByEmail(email);

  if (!user) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
  }

  const { passwordHash: _passwordHash, ...publicUser } = user;

  res.status(200).json({
    data: buildAuthPayload(publicUser)
  });
}

export async function me(req, res) {
  const user = await findPublicUserById(req.user.id);

  if (!user) {
    throw new ApiError(404, 'NOT_FOUND', 'User not found.');
  }

  res.status(200).json({
    data: user
  });
}

export async function logout(_req, res) {
  // We use JWT now, so logout is handled client side by deleting token.
  res.status(200).json({
    data: {
      success: true
    }
  });
}
