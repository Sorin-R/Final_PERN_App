-- This SQL file defines part of the database logic.
-- Input:
--   $1 = user_id (UUID)
-- Output:
--   One row with "summary" JSON object:
--   {
--     total,
--     interviews,
--     offers,
--     rejections,
--     upcoming_follow_ups: [],
--     recent_applications: []
--   }

WITH user_apps AS (
  SELECT *
  FROM applications
  WHERE user_id = $1
),
upcoming AS (
  SELECT
    id,
    company,
    role,
    status,
    follow_up_date,
    updated_at
  FROM user_apps
  WHERE follow_up_date IS NOT NULL
  ORDER BY follow_up_date ASC
  LIMIT 5
),
recent AS (
  SELECT
    id,
    company,
    role,
    status,
    date_applied,
    updated_at
  FROM user_apps
  ORDER BY updated_at DESC
  LIMIT 5
)
SELECT jsonb_build_object(
  'total', (SELECT count(*) FROM user_apps),
  'interviews', (SELECT count(*) FROM user_apps WHERE status = 'Interview'),
  'offers', (SELECT count(*) FROM user_apps WHERE status = 'Offer'),
  'rejections', (SELECT count(*) FROM user_apps WHERE status = 'Rejected'),
  'upcoming_follow_ups', COALESCE((SELECT jsonb_agg(to_jsonb(upcoming)) FROM upcoming), '[]'::jsonb),
  'recent_applications', COALESCE((SELECT jsonb_agg(to_jsonb(recent)) FROM recent), '[]'::jsonb)
) AS summary;
