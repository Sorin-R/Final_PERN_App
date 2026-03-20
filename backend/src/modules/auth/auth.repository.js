// This file handles auth.repository.js logic.
import { pool } from '../../db/pool.js';

function mapPublicUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export async function findAuthUserByEmail(email) {
  const query = `
    SELECT id, name, email, password_hash, created_at, updated_at
    FROM users
    WHERE lower(email) = lower($1)
    LIMIT 1
  `;

  const result = await pool.query(query, [email]);

  if (!result.rows.length) {
    return null;
  }

  const row = result.rows[0];

  return {
    ...mapPublicUser(row),
    passwordHash: row.password_hash
  };
}

export async function createUser({ name, email, passwordHash }) {
  const query = `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, created_at, updated_at
  `;

  const values = [name, email, passwordHash];
  const result = await pool.query(query, values);
  return mapPublicUser(result.rows[0]);
}

export async function findPublicUserById(userId) {
  const query = `
    SELECT id, name, email, created_at, updated_at
    FROM users
    WHERE id = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [userId]);
  return result.rows.length ? mapPublicUser(result.rows[0]) : null;
}
