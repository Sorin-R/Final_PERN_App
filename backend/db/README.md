# Database Setup (PostgreSQL)

This folder contains SQL migrations for the MVP database.

## 1) Schema Overview
- `users`
- `applications` (many-to-one with `users`)
- `application_status` enum type
- `updated_at` trigger for automatic timestamp update
- query helper for dashboard summary

## 2) Create Local Database
If PostgreSQL server is running locally:

```bash
bash backend/db/scripts/create_database.sh careerswitch_tracker
```

If your local database user is not default, use:

```bash
PGUSER=<postgres_user> bash backend/db/scripts/create_database.sh careerswitch_tracker
```

## 3) Run Migrations
Set connection string:

```bash
export DATABASE_URL="postgres://<user>:<password>@localhost:5432/careerswitch_tracker"
```

Run:

```bash
bash backend/db/scripts/run_migrations.sh
```

## 4) Files Order
Migrations run in this order:
1. `001_extensions_and_types.sql`
2. `002_create_tables.sql`
3. `003_create_updated_at_trigger.sql`
4. `004_create_indexes.sql`

## 5) Verify Tables
After migration:

```bash
psql "$DATABASE_URL" -c "\\dt"
psql "$DATABASE_URL" -c "\\d+ users"
psql "$DATABASE_URL" -c "\\d+ applications"
```

## 6) ERD
- Mermaid ERD: `backend/db/erd/ERD.md`
- DBML model: `backend/db/erd/schema.dbml`

You can copy these into tools like ERDPlus (manual recreate) or DB diagram tools that support DBML.
