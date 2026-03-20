// This file handles env.js logic.
import dotenv from 'dotenv';

dotenv.config();

function asNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
}

export const env = {
  PORT: asNumber(process.env.PORT, 4000),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  DATABASE_URL: process.env.DATABASE_URL ?? '',
  JWT_SECRET: process.env.JWT_SECRET ?? 'dev-secret-change-me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '7d',
  JWT_ISSUER: process.env.JWT_ISSUER ?? 'career-switch-tracker-api',
  JWT_AUDIENCE: process.env.JWT_AUDIENCE ?? 'career-switch-tracker-client',
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? 'http://localhost:5173'
};

if (!env.DATABASE_URL) {
  // The app can still start, but DB endpoints will fail until this is set.
  console.warn('[env] DATABASE_URL is missing. Add it in backend/.env');
}

if (env.NODE_ENV === 'production') {
  if (!env.JWT_SECRET || env.JWT_SECRET === 'dev-secret-change-me' || env.JWT_SECRET.length < 32) {
    throw new Error('[env] JWT_SECRET is weak or missing in production.');
  }
}
