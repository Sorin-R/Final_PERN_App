// This file handles dashboard.repository.js logic.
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

function mapApplicationRow(row) {
  return {
    id: row.id,
    company: row.company,
    role: row.role,
    status: row.status,
    dateApplied: toDateOnly(row.date_applied),
    followUpDate: toDateOnly(row.follow_up_date),
    updatedAt: toIsoTimestamp(row.updated_at)
  };
}

export async function getDashboardSummary(userId) {
  const totalsQuery = `
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'Interview')::int AS interviews,
      COUNT(*) FILTER (WHERE status = 'Offer')::int AS offers,
      COUNT(*) FILTER (WHERE status = 'Rejected')::int AS rejections
    FROM applications
    WHERE user_id = $1
  `;

  const upcomingQuery = `
    SELECT id, company, role, status, date_applied, follow_up_date, updated_at
    FROM applications
    WHERE user_id = $1
      AND follow_up_date IS NOT NULL
    ORDER BY follow_up_date ASC
    LIMIT 5
  `;

  const recentQuery = `
    SELECT id, company, role, status, date_applied, follow_up_date, updated_at
    FROM applications
    WHERE user_id = $1
    ORDER BY updated_at DESC
    LIMIT 5
  `;

  const [totalsResult, upcomingResult, recentResult] = await Promise.all([
    pool.query(totalsQuery, [userId]),
    pool.query(upcomingQuery, [userId]),
    pool.query(recentQuery, [userId])
  ]);

  const totals = totalsResult.rows[0] ?? {
    total: 0,
    interviews: 0,
    offers: 0,
    rejections: 0
  };

  return {
    total: totals.total,
    interviews: totals.interviews,
    offers: totals.offers,
    rejections: totals.rejections,
    upcomingFollowUps: upcomingResult.rows.map(mapApplicationRow),
    recentApplications: recentResult.rows.map(mapApplicationRow)
  };
}
