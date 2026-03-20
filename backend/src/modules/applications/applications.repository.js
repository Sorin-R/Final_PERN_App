// This file handles applications.repository.js logic.
import { pool } from '../../db/pool.js';

function toDateOnly(value) {
  if (!value) {
    return null;
  }

  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? String(value).slice(0, 10) : parsed.toISOString().slice(0, 10);
}

function toIsoTimestamp(value) {
  if (!value) {
    return null;
  }

  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? String(value) : parsed.toISOString();
}

function mapApplication(row) {
  return {
    id: row.id,
    userId: row.user_id,
    company: row.company,
    role: row.role,
    jobLink: row.job_link,
    salaryMin: row.salary_min,
    salaryMax: row.salary_max,
    status: row.status,
    dateApplied: toDateOnly(row.date_applied),
    followUpDate: toDateOnly(row.follow_up_date),
    notes: row.notes,
    createdAt: toIsoTimestamp(row.created_at),
    updatedAt: toIsoTimestamp(row.updated_at)
  };
}

const RETURNING_COLUMNS = `
  id,
  user_id,
  company,
  role,
  job_link,
  salary_min,
  salary_max,
  status,
  date_applied,
  follow_up_date,
  notes,
  created_at,
  updated_at
`;

export async function listByUser(userId, filters) {
  const values = [userId];
  const conditions = ['user_id = $1'];

  if (filters.status) {
    values.push(filters.status);
    conditions.push(`status = $${values.length}`);
  }

  if (filters.search) {
    values.push(`%${filters.search}%`);
    conditions.push(`(company ILIKE $${values.length} OR role ILIKE $${values.length})`);
  }

  if (filters.date) {
    values.push(filters.date);
    conditions.push(`date_applied = $${values.length}`);
  }

  const query = `
    SELECT ${RETURNING_COLUMNS}
    FROM applications
    WHERE ${conditions.join(' AND ')}
    ORDER BY updated_at DESC
  `;

  const result = await pool.query(query, values);
  return result.rows.map(mapApplication);
}

export async function createForUser(userId, payload) {
  const query = `
    INSERT INTO applications (
      user_id,
      company,
      role,
      job_link,
      salary_min,
      salary_max,
      status,
      date_applied,
      follow_up_date,
      notes
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    RETURNING ${RETURNING_COLUMNS}
  `;

  const values = [
    userId,
    payload.company,
    payload.role,
    payload.jobLink ?? null,
    payload.salaryMin ?? null,
    payload.salaryMax ?? null,
    payload.status,
    payload.dateApplied,
    payload.followUpDate ?? null,
    payload.notes ?? ''
  ];

  const result = await pool.query(query, values);
  return mapApplication(result.rows[0]);
}

export async function findByIdAndUser(userId, applicationId) {
  const query = `
    SELECT ${RETURNING_COLUMNS}
    FROM applications
    WHERE id = $1 AND user_id = $2
    LIMIT 1
  `;

  const result = await pool.query(query, [applicationId, userId]);
  return result.rows.length ? mapApplication(result.rows[0]) : null;
}

export async function updateByIdAndUser(userId, applicationId, payload) {
  const keyToColumn = {
    company: 'company',
    role: 'role',
    jobLink: 'job_link',
    salaryMin: 'salary_min',
    salaryMax: 'salary_max',
    status: 'status',
    dateApplied: 'date_applied',
    followUpDate: 'follow_up_date',
    notes: 'notes'
  };

  const values = [];
  const setClauses = [];

  Object.entries(payload).forEach(([key, value]) => {
    const column = keyToColumn[key];

    if (!column) {
      return;
    }

    values.push(value ?? null);
    setClauses.push(`${column} = $${values.length}`);
  });

  if (!setClauses.length) {
    return findByIdAndUser(userId, applicationId);
  }

  values.push(userId);
  values.push(applicationId);

  const query = `
    UPDATE applications
    SET ${setClauses.join(', ')}
    WHERE user_id = $${values.length - 1} AND id = $${values.length}
    RETURNING ${RETURNING_COLUMNS}
  `;

  const result = await pool.query(query, values);
  return result.rows.length ? mapApplication(result.rows[0]) : null;
}

export async function deleteByIdAndUser(userId, applicationId) {
  const query = `
    DELETE FROM applications
    WHERE id = $1 AND user_id = $2
    RETURNING id
  `;

  const result = await pool.query(query, [applicationId, userId]);
  return result.rows.length > 0;
}
