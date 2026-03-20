-- This SQL file defines part of the database logic.
-- Enable extension for UUID generation.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create enum only once.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'application_status') THEN
    CREATE TYPE application_status AS ENUM (
      'Saved',
      'Applied',
      'Interview',
      'Offer',
      'Rejected'
    );
  END IF;
END
$$;
