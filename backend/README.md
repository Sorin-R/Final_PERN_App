# Backend API (Express + PostgreSQL)

## Quick Start

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` from `.env.example` and fill values.

3. Create database + run migrations:
```bash
bash db/scripts/create_database.sh careerswitch_tracker
bash db/scripts/run_migrations.sh
```

4. Start API:
```bash
npm run dev
```

## Endpoint Summary

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/applications`
- `POST /api/applications`
- `GET /api/applications/:id`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`
- `GET /api/dashboard/summary`

## Security

See:
- `backend/SECURITY.md`

## Tests

```bash
npm run test
```
