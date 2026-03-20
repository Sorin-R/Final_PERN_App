# ERDPlus Mapping

Use this mapping when creating the ERD in ERDPlus.

## Entity: `users`
- `id` (PK, UUID)
- `name` (varchar 120, required)
- `email` (varchar 255, required, unique case-insensitive)
- `password_hash` (text, required)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

## Entity: `applications`
- `id` (PK, UUID)
- `user_id` (FK -> users.id)
- `company` (varchar 180, required)
- `role` (varchar 180, required)
- `job_link` (text, optional)
- `salary_min` (integer, optional)
- `salary_max` (integer, optional)
- `status` (enum: Saved, Applied, Interview, Offer, Rejected)
- `date_applied` (date, required)
- `follow_up_date` (date, optional)
- `notes` (text, optional)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

## Relationship
- `users` 1 --- N `applications`
- Participation:
- `applications` side is total (every application must have a user)
- `users` side is partial (a user can have zero applications)
