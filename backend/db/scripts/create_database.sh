#!/usr/bin/env bash
# This script automates database setup tasks.
set -euo pipefail

DB_NAME="${1:-careerswitch_tracker}"
PGHOST="${PGHOST:-localhost}"
PGPORT="${PGPORT:-5432}"
PGUSER="${PGUSER:-${USER}}"

echo "Checking database '${DB_NAME}' on ${PGHOST}:${PGPORT} as ${PGUSER}..."

DB_EXISTS="$(
  psql \
    -h "${PGHOST}" \
    -p "${PGPORT}" \
    -U "${PGUSER}" \
    -d postgres \
    -tAc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'"
)"

if [[ "${DB_EXISTS}" == "1" ]]; then
  echo "Database '${DB_NAME}' already exists."
  exit 0
fi

createdb \
  -h "${PGHOST}" \
  -p "${PGPORT}" \
  -U "${PGUSER}" \
  "${DB_NAME}"

echo "Database '${DB_NAME}' created."
