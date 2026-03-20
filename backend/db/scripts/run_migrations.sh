#!/usr/bin/env bash
# This script automates database setup tasks.
set -euo pipefail

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "DATABASE_URL is missing."
  echo "Example: export DATABASE_URL='postgres://user:password@localhost:5432/careerswitch_tracker'"
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MIGRATIONS_DIR="${SCRIPT_DIR}/../migrations"

echo "Using DATABASE_URL=${DATABASE_URL}"
echo "Running migrations from ${MIGRATIONS_DIR}"

for file in "${MIGRATIONS_DIR}"/*.sql; do
  echo "-> Running $(basename "$file")"
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f "$file"
done

echo "Migrations complete."
