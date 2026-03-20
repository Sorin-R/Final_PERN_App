# Endpoint Security Notes

## Private vs Public Endpoints

Public:
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`

Private (JWT required):
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/applications`
- `POST /api/applications`
- `GET /api/applications/:id`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`
- `GET /api/dashboard/summary`

## Protections Added
- JWT authentication middleware for all private routes.
- `helmet` for secure headers.
- CORS allowlist and blocked-origin handling.
- Rate limiting on auth and API endpoints.
- Body parser limit (`1mb`) to reduce abuse risk.
- JSON-only enforcement for write requests.
- Input sanitization middleware for dangerous object keys and null bytes.
- Strict field validation/sanitization in auth and applications handlers.
- Stronger password rules at register.
- Parameterized SQL queries only.
- Central error handler that maps PostgreSQL validation errors to safe API responses.
