# Phase 03 — Software Requirements Specification (SRS)

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Phase 04 (System Architecture & RBAC) begins only after this SRS is reviewed and approved.

---

## 1. Application Overview

The **Project Management System** is a multi-tenant B2B SaaS platform built with:
- **3 React Frontend Applications:** Platform Admin Console (`admin.*`), Organization Workspace (`app.*`), and Client Portal (`clients.*`).
- **1 Django REST Framework (DRF) Backend:** Unified API layer with JWT authentication and RBAC enforcement.
- **1 MySQL Database:** Multi-tenant relational schema with strict `organization_id` isolation.

---

## 2. Module Specifications

| Module | Target App(s) | Core Capabilities |
| :--- | :--- | :--- |
| **M1. Authentication & Session** | All 3 Apps | Login, logout, JWT access/refresh, password reset, email verification. |
| **M2. Platform Administration** | App 1 (Platform) | Tenant onboarding, org activation/suspension, subscription plans, platform analytics, platform audit logs. |
| **M3. Organization & HR** | App 2 (Org) | Company profile, departments, employee invitations, deactivation, custom roles & permissions. |
| **M4. Project & Milestone** | App 2 (Org), App 3 (Client read-only) | Project CRUD, unique project codes, team allocation, milestones, lifecycle states. |
| **M5. Task & Kanban Engine** | App 2 (Org) | Tasks, subtasks, dependencies, Kanban board, task review workflow, calendar, time tracking. |
| **M6. Collaboration & Client Portal** | App 2 (Org), App 3 (Client) | Internal comments/files, client invitations, deliverable publishing, client feedback, notifications. |
| **M7. Reports & Audit Logs** | All 3 Apps | Role-specific dashboards, workload/time/progress reports, CSV/PDF exports, immutable audit logs. |

---

## 3. Detailed Functional Specifications & Acceptance Criteria

### 3.1 `FR-AUTH-001` — User Authentication & JWT
- **Specification:** Users authenticate with email and password. Valid credentials return a short-lived JWT access token and a refresh token.
- **Acceptance Criteria:**
  - Valid credentials return `200 OK` with `access` and `refresh` tokens.
  - Invalid credentials return `401 Unauthorized` without leaking whether the email exists.
  - Suspended organization users are blocked from logging into App 2 / App 3.

### 3.2 `FR-PLAT-001` — Organization Activation & Suspension
- **Specification:** Platform Super Admin can activate, suspend, or reactivate customer organizations.
- **Acceptance Criteria:**
  - Suspending an organization immediately blocks workspace access for its members.
  - All state changes are recorded in Platform Audit Logs with actor ID and timestamp.
  - Super Admin cannot view private customer project files or internal task notes by default.

### 3.3 `FR-ORG-001` — Employee & Department Management
- **Specification:** Organization Owner and authorized Admins can create departments, invite employees via email, and assign organizational roles.
- **Acceptance Criteria:**
  - Duplicate email invitations within the same organization are rejected (`400 Bad Request`).
  - Organization Admin cannot elevate their own role or modify protected Owner permissions (`403 Forbidden`).
  - Deactivating an employee revokes active sessions and flags assigned tasks for reassignment.

### 3.4 `FR-PROJ-001` — Create & Manage Project
- **Specification:** Authorized users (Owner, Admin, PM) can create projects belonging to their organization with a unique project code, name, description, start/end dates, status, and assigned Project Manager.
- **Acceptance Criteria:**
  - Duplicate project codes within the same organization are rejected (`400 Bad Request`).
  - Unauthorized users (e.g., Developer, Client) receive `403 Forbidden`.
  - Project appears in the organization's project listing scoped strictly to `organization_id`.

### 3.5 `FR-TASK-001` — Task Execution & Review Workflow
- **Specification:** Team Leaders/PMs assign tasks to project members. Developers update status (`To Do` -> `In Progress` -> `In Review`), log hours, and upload deliverables. Team Leaders approve (`Done`) or request changes (`Changes Requested`).
- **Acceptance Criteria:**
  - Assigned Developer can update their own task status and log time.
  - Unassigned users or users outside the project receive `403 Forbidden`.
  - Developer cannot self-approve a task when independent review is required.

### 3.6 `FR-CLIENT-001` — Deliverable Publishing & Client Feedback
- **Specification:** Project Manager invites Clients to specific projects and explicitly publishes approved milestones/deliverables to the Client Portal.
- **Acceptance Criteria:**
  - Client can view only explicitly shared projects and published deliverables.
  - Client cannot access internal task notes, internal comments, or unapproved files (`403 Forbidden`).
  - Client feedback creates a notification for the Project Manager.

### 3.7 `FR-REP-001` — Role-Specific Reports & Auditability
- **Specification:** Each role sees analytics scoped to their authorization level (Platform, Organization, Project, Team, Personal, or Client).
- **Acceptance Criteria:**
  - Reports never aggregate data across different tenant organizations (except Platform Super Admin aggregate metrics).
  - Audit logs are append-only and cannot be edited or deleted via API.

---

## 4. Security & Multi-Tenancy Requirements

1. **Tenant Isolation:** Every organization-owned table includes `organization_id`. Middleware and queryset filters enforce tenant isolation on every request.
2. **RBAC & Object-Level Permissions:** DRF permission classes verify both role capability (e.g., `can_create_project`) and object ownership/membership (e.g., `is_project_member`).
3. **Data Protection:** Passwords hashed with Argon2/bcrypt; TLS/HTTPS in production; CORS restricted to the 3 frontend origins.
4. **File Security:** Uploaded deliverables stored in the local server's media folder (`MEDIA_ROOT`) with authenticated, permission-checked download endpoints.

---

## 5. Integration Requirements

- **API Documentation:** Auto-generated OpenAPI 3.0 / Swagger UI (`drf-spectacular`) for all endpoints.
- **Email Service (SMTP / SES):** Transactional emails for employee invitations, client invitations, password resets, and task/deliverable notifications.
- **File Storage:** Local server media folder (`MEDIA_ROOT`) for development and initial deployment.

---

## 6. Phase 3 Completion Criteria

- [x] Application overview and 7 module specifications defined.
- [x] Detailed functional specifications with acceptance criteria documented.
- [x] Security, multi-tenancy, and integration requirements specified.
- [ ] **User Review & Approval** to proceed to **Phase 04 — System Architecture & RBAC**.
