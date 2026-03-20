-- This SQL file defines part of the database logic.
-- Speeds up fetching applications per user.
CREATE INDEX IF NOT EXISTS idx_applications_user_id
  ON applications (user_id);

-- Speeds up status filters inside one user scope.
CREATE INDEX IF NOT EXISTS idx_applications_user_status
  ON applications (user_id, status);

-- Speeds up date filtering in list page.
CREATE INDEX IF NOT EXISTS idx_applications_user_date_applied
  ON applications (user_id, date_applied DESC);

-- Speeds up dashboard upcoming follow-ups query.
CREATE INDEX IF NOT EXISTS idx_applications_user_follow_up
  ON applications (user_id, follow_up_date)
  WHERE follow_up_date IS NOT NULL;
