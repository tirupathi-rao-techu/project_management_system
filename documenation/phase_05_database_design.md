# Phase 05 — Database Design (MySQL)

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Phase 06 (UI/UX Design) begins only after this database schema and ERD are reviewed and approved.

---

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ ORGANIZATION_MEMBER : belongs_to
    ORGANIZATION ||--o{ ORGANIZATION_MEMBER : has
    ORGANIZATION ||--o{ DEPARTMENT : has
    ORGANIZATION ||--o{ PROJECT : owns
    SUBSCRIPTION_PLAN ||--o{ ORGANIZATION : subscribes
    DEPARTMENT ||--o{ ORGANIZATION_MEMBER : groups
    ROLE ||--o{ ORGANIZATION_MEMBER : assigns

    PROJECT ||--o{ PROJECT_MEMBER : has
    USER ||--o{ PROJECT_MEMBER : participates
    PROJECT ||--o{ MILESTONE : contains
    MILESTONE ||--o{ TASK : groups
    PROJECT ||--o{ TASK : contains
    TASK ||--o{ TASK : subtask_of
    USER ||--o{ TASK : assigned_to
    TASK ||--o{ TASK_REVIEW : reviewed_in
    TASK ||--o{ TIME_LOG : tracks
    TASK ||--o{ COMMENT : has
    TASK ||--o{ ATTACHMENT : has
    ORGANIZATION ||--o{ AUDIT_LOG : records
```

---

## 2. Core Tables & Data Dictionary

### 2.1 `users` (Platform & Tenant Users)
- `id` (BIGINT, PK, Auto Increment)
- `email` (VARCHAR(255), UNIQUE, NOT NULL, Indexed)
- `password` (VARCHAR(255), NOT NULL)
- `full_name` (VARCHAR(150), NOT NULL)
- `is_platform_admin` (BOOLEAN, DEFAULT FALSE)
- `is_email_verified` (BOOLEAN, DEFAULT FALSE)
- `is_active` (BOOLEAN, DEFAULT TRUE)
- `created_at`, `updated_at` (DATETIME)

### 2.2 `subscription_plans` & `organizations`
- **`subscription_plans`:** `id` (PK), `name` (VARCHAR(100)), `max_users` (INT), `max_projects` (INT), `price_monthly` (DECIMAL(10,2)), `is_active` (BOOLEAN).
- **`organizations`:** `id` (PK), `name` (VARCHAR(200)), `slug` (VARCHAR(100), UNIQUE), `owner_id` (FK -> `users.id`), `plan_id` (FK -> `subscription_plans.id`), `status` (ENUM: `pending`, `active`, `suspended`), `created_at`, `updated_at`.

### 2.3 `departments`, `roles` & `organization_members`
- **`departments`:** `id` (PK), `organization_id` (FK -> `organizations.id`, Indexed), `name` (VARCHAR(100)). *Unique: `(organization_id, name)`*.
- **`roles`:** `id` (PK), `organization_id` (FK -> `organizations.id`, NULLABLE for system roles), `name` (VARCHAR(100)), `permissions_json` (JSON).
- **`organization_members`:** `id` (PK), `organization_id` (FK, Indexed), `user_id` (FK -> `users.id`), `department_id` (FK, NULLABLE), `role_id` (FK -> `roles.id`), `status` (ENUM: `invited`, `active`, `deactivated`), `joined_at` (DATETIME). *Unique: `(organization_id, user_id)`*.

### 2.4 `projects`, `project_members` & `milestones`
- **`projects`:** `id` (PK), `organization_id` (FK, Indexed), `project_code` (VARCHAR(30)), `name` (VARCHAR(200)), `description` (TEXT), `manager_id` (FK -> `users.id`), `start_date` (DATE), `end_date` (DATE), `status` (ENUM: `planned`, `active`, `on_hold`, `completed`, `cancelled`), `created_at`, `updated_at`. *Unique: `(organization_id, project_code)`*.
- **`project_members`:** `id` (PK), `project_id` (FK, Indexed), `user_id` (FK), `project_role` (ENUM: `project_manager`, `team_leader`, `developer`, `client`). *Unique: `(project_id, user_id)`*.
- **`milestones`:** `id` (PK), `organization_id` (FK, Indexed), `project_id` (FK, Indexed), `title` (VARCHAR(200)), `due_date` (DATE), `status` (ENUM: `pending`, `in_progress`, `completed`), `is_published_to_client` (BOOLEAN, DEFAULT FALSE).

### 2.5 `tasks`, `task_reviews` & `time_logs`
- **`tasks`:** `id` (PK), `organization_id` (FK, Indexed), `project_id` (FK, Indexed), `milestone_id` (FK, NULLABLE), `parent_task_id` (FK -> `tasks.id`, NULLABLE), `title` (VARCHAR(255)), `description` (TEXT), `assigned_to_id` (FK -> `users.id`, NULLABLE), `priority` (ENUM: `low`, `medium`, `high`, `urgent`), `status` (ENUM: `todo`, `in_progress`, `in_review`, `changes_requested`, `blocked`, `done`), `due_date` (DATE), `created_at`, `updated_at`.
- **`task_reviews`:** `id` (PK), `task_id` (FK, Indexed), `reviewer_id` (FK -> `users.id`), `decision` (ENUM: `approved`, `changes_requested`), `feedback` (TEXT), `reviewed_at` (DATETIME).
- **`time_logs`:** `id` (PK), `organization_id` (FK, Indexed), `task_id` (FK, Indexed), `user_id` (FK -> `users.id`), `hours` (DECIMAL(5,2)), `work_date` (DATE), `notes` (VARCHAR(255)).

### 2.6 `comments`, `attachments` & `audit_logs`
- **`comments`:** `id` (PK), `organization_id` (FK, Indexed), `project_id` (FK), `task_id` (FK, NULLABLE), `milestone_id` (FK, NULLABLE), `author_id` (FK -> `users.id`), `body` (TEXT), `is_internal` (BOOLEAN, DEFAULT TRUE), `created_at` (DATETIME).
- **`attachments`:** `id` (PK), `organization_id` (FK, Indexed), `project_id` (FK), `task_id` (FK, NULLABLE), `uploaded_by_id` (FK -> `users.id`), `file_path` (VARCHAR(500) — stored in `MEDIA_ROOT`), `is_published_to_client` (BOOLEAN, DEFAULT FALSE), `uploaded_at` (DATETIME).
- **`audit_logs`:** `id` (PK), `organization_id` (FK, NULLABLE for platform logs, Indexed), `actor_id` (FK -> `users.id`), `action` (VARCHAR(100)), `target_type` (VARCHAR(100)), `target_id` (BIGINT), `metadata_json` (JSON), `created_at` (DATETIME).

---

## 3. Indexing, Normalization & Tenant Isolation

- **3NF Normalization:** All tables eliminate redundant data; role assignments and project memberships use dedicated junction tables.
- **Multi-Tenant Indexing:** Composite indexes on `(organization_id, status)` and `(organization_id, project_id)` ensure fast tenant-scoped queries.
- **Referential Integrity:** `ON DELETE RESTRICT` on financial/audit/project history; `ON DELETE CASCADE` only on dependent child records where appropriate.

---

## 4. Phase 5 Completion Criteria

- [x] Complete ERD and table relationships defined.
- [x] Data Dictionary with PKs, FKs, ENUMs, and unique constraints documented.
- [x] Multi-tenant `organization_id` isolation and indexing strategy established.
- [ ] **User Review & Approval** to proceed to **Phase 06 — UI/UX Design**.
