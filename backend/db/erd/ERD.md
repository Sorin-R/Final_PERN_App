# ERD (Entity Relationship Diagram)

Use this diagram as your visual source.  
You can recreate the same model in ERDPlus.

```mermaid
erDiagram
  USERS ||--o{ APPLICATIONS : "owns"

  USERS {
    uuid id PK
    varchar name
    varchar email
    text password_hash
    timestamptz created_at
    timestamptz updated_at
  }

  APPLICATIONS {
    uuid id PK
    uuid user_id FK
    varchar company
    varchar role
    text job_link
    int salary_min
    int salary_max
    application_status status
    date date_applied
    date follow_up_date
    text notes
    timestamptz created_at
    timestamptz updated_at
  }
```

## Relationship Notes
- One `users` row can have many `applications` rows.
- Each `applications.user_id` references `users.id`.
- `ON DELETE CASCADE` means if a user is deleted, their applications are deleted too.
