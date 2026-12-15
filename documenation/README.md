# Project Management System (Multi-Tenant SaaS)

A commercial, multi-tenant SaaS Project Management System built with **3 React frontend applications**, **1 Django REST Framework backend**, and **1 MySQL database**, supporting **7 user roles** across **4 authorization levels**.

For the full architecture, role specifications, end-to-end workflows, and 15-phase roadmap, see:
- [project_architecture_overview.md](./project_architecture_overview.md)
- [project_architecture_overview.txt](./project_architecture_overview.txt)

---

## Architecture Overview

| Layer | Technology / Structure |
| :--- | :--- |
| **Frontend** | 3 React applications in a single Git monorepo (`HTML`, `CSS`, `Bootstrap`, `React Context`) |
| **Backend** | Python, Django, Django REST Framework (DRF), OpenAPI / Swagger |
| **Database** | MySQL (multi-tenant data isolation) |
| **Authentication & AuthZ** | JWT (Access & Refresh) + Customizable RBAC |
| **Testing** | Vitest, Django tests, API tests, End-to-End (E2E) tests |

### Three React Applications (7 Dashboards)

1. **Platform Admin Console** (`admin.example.com`) — *Platform Super Admin*
   - Platform Dashboard, Organization Management, Platform Users, Subscriptions, Analytics, Audit Logs, Global Config.
2. **Organization Workspace** (`app.example.com`) — *Organization Owner, Organization Admin, Project Manager, Team Leader, Developer / Team Member*
   - Role-specific dashboards, Employees, Departments, Roles & Permissions, Projects, Teams, Tasks, Kanban, Milestones, Collaboration, Reports.
3. **Client Portal** (`clients.example.com`) — *Client / External Viewer*
   - Client Dashboard, Shared Projects, Progress, Published Milestones, Approved Deliverables, Feedback & Comments.

---

## Development Lifecycle

This project follows a **15-phase gated development lifecycle** using **vertical-slice development** for implementation:

- **Phases 01–06 (Discovery & Design):** Product Discovery → Requirements Gathering → SRS → System Architecture & RBAC → Database Design → UI/UX Design *(no coding until approved)*.
- **Phases 07–13 (Vertical-Slice Build):** Environment & Foundation → Auth & RBAC → Platform & Org Management → Project & Team Management → Task & Workflow Engine → Collaboration & Client Portal → Reports & Analytics.
- **Phases 14–15 (Verification & Launch):** QA, Security & Tenant Isolation Testing → Production Deployment.

---

## Current Status

- **Active Phase:** Phase 01 — Product Discovery & Business Understanding
- **Next Deliverables:** Product Vision Document, Problem Statement, Target Customer Analysis, and In-Scope / Out-of-Scope boundaries.
