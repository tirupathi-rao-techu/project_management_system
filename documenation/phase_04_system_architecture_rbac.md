# Phase 04 — System Architecture & RBAC

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Phase 05 (Database Design) begins only after this architecture and RBAC matrix are reviewed and approved.

---

## 1. Three-Frontend Monorepo Architecture

```text
project_management_system/
├── frontend/
│   ├── platform-admin/      # React App 1: Platform Admin Console (admin.*)
│   ├── org-workspace/       # React App 2: Organization Workspace (app.*)
│   ├── client-portal/       # React App 3: Client Portal (clients.*)
│   └── shared/              # Shared UI components, Bootstrap theme, Axios client, validators
└── backend/                 # Unified Django + DRF + MySQL Backend
```

- **Shared Package:** Centralizes JWT token handling, Axios interceptors, form validation, and common Bootstrap UI components so nothing is duplicated across the 3 apps.

---

## 2. Django Backend Architecture & Coding Standards

- **View Strategy:** All endpoints will be built cleanly using DRF's **`APIView`**, **`GenericAPIView`**, and **concrete generic views** (`ListCreateAPIView`, `RetrieveUpdateDestroyAPIView`, `RetrieveAPIView`, etc.)—keeping the code explicit, readable, and easy to maintain without complex ViewSet magic.
- **No Hardcoding:** All secrets, database credentials, allowed origins, and environment flags are loaded from `.env` via `settings.py`. Statuses, role keys, and permission codes use centralized Python `TextChoices` / constants.
- **App Structure:**
  - `accounts/` — Users, JWT auth, password reset, email verification
  - `platform_admin/` — Organizations, subscriptions, platform audit logs
  - `organizations/` — Company profile, departments, employees, custom roles
  - `projects/` — Projects, memberships, milestones
  - `tasks/` — Tasks, subtasks, Kanban, task reviews, time logs
  - `collaboration/` — Comments, local media attachments (`MEDIA_ROOT`), notifications, client portal

---

## 3. Multi-Tenancy & Data Isolation

- **Shared Database, Isolated Rows:** Every organization-owned table (`Department`, `Employee`, `Project`, `Milestone`, `Task`, `AuditLog`) includes an `organization_id` foreign key.
- **Enforcement:**
  1. Authenticated requests resolve the user's active `organization_id` from their membership.
  2. Every `GenericAPIView` / `APIView` queryset is filtered by `organization_id` (`queryset.filter(organization=request.organization)`).
  3. Object-level permissions verify that the requested record belongs to the user's organization and that the user has the required role/membership.

---

## 4. RBAC Matrix (7 Roles)

| Action / Capability | Super Admin | Org Owner | Org Admin | Project Manager | Team Leader | Developer | Client |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Activate / Suspend Organization** | Yes | No | No | No | No | No | No |
| **Manage Subscription Plans** | Yes | View Own | No | No | No | No | No |
| **View Private Customer Files** | Audited Only | Yes | Policy | Assigned | Assigned | Assigned | Published |
| **Manage Org Settings & Ownership** | No | Yes | No | No | No | No | No |
| **Manage Departments & Employees** | No | Yes | Yes | No | No | No | No |
| **Manage Custom Roles & RBAC** | Platform | Yes | Limited | No | No | No | No |
| **Create / Update Projects** | Oversight | Yes | Policy | Assigned | No | No | No |
| **Allocate Project Team & Milestones** | No | Yes | Policy | Yes | No | No | No |
| **Create & Assign Tasks** | No | Yes | No | Yes | Yes | No | No |
| **Update Own Task & Log Time** | No | No | No | Yes | Yes | Yes | No |
| **Review & Approve Tasks** | No | No | No | Yes | Yes | No | No |
| **Publish Deliverables to Client** | No | Yes | No | Yes | No | No | No |
| **View Published Deliverables & Feedback** | No | Yes | No | Yes | No | No | Yes |
| **View Role-Scoped Reports** | Platform | Org | Org | Project | Team | Personal | Published |

---

## 5. Organization-Level vs. Project-Level Access

- **Organization-Level Roles:** `Organization Owner`, `Organization Admin`, `Employee` (base membership).
- **Project-Level Roles:** `Project Manager`, `Team Leader`, `Developer`, `Client` (assigned per project via `ProjectMember`).
- A user can be a **Developer** on Project A and a **Team Leader** on Project B; permissions are evaluated dynamically per project context.

---

## 6. Phase 4 Completion Criteria

- [x] Three-frontend monorepo structure defined.
- [x] Django/DRF `APIView` & `GenericAPIView` standards established.
- [x] Multi-tenancy isolation strategy documented.
- [x] Full 7-role RBAC Matrix and org-vs-project access rules defined.
- [ ] **User Review & Approval** to proceed to **Phase 05 — Database Design**.
