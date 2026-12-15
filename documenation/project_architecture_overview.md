# Project Management System — Production Architecture & End-to-End Development Overview

> This document serves as the **Master Architecture & Development Overview** for a commercial, multi-tenant SaaS Project Management System. It consolidates the finalized architectural decisions, role-based access control (RBAC) model, end-to-end business workflows, and the 15-phase product development lifecycle.

---

## 1. Executive Overview & Core Architecture

The system is designed as a **commercial multi-tenant SaaS platform** rather than a single-tenant or academic project. It separates concerns across **three independent React frontend applications**, **one unified Django REST Framework backend**, and **one multi-tenant MySQL database**.

### Baseline Technology Stack

| Component | Decision |
| :--- | :--- |
| **Architecture** | Multi-tenant SaaS |
| **Frontend Applications** | 3 React applications (maintained in a single Git monorepo with shared UI/API packages) |
| **User Roles** | 7 primary roles across 4 authorization levels |
| **Authorization** | Customizable Role-Based Access Control (RBAC) |
| **Backend** | Python + Django + Django REST Framework (DRF) |
| **Database** | MySQL (multi-tenant data isolation) |
| **Authentication** | JWT (Access & Refresh tokens) |
| **Frontend Styling** | HTML, CSS, Bootstrap |
| **Frontend State** | React State & Context API (initial baseline) |
| **API Communication** | Axios or Fetch |
| **API Documentation** | OpenAPI / Swagger |
| **Testing** | Vitest, Django tests, API tests, and End-to-End (E2E) tests |
| **Source Control** | Git & GitHub |
| **Deployment** | AWS or equivalent cloud infrastructure |

### Proposed Subdomain Routing

- `admin.example.com` — **Platform Admin Console** (React App 1)
- `app.example.com` — **Organization Workspace** (React App 2)
- `clients.example.com` — **Client Portal** (React App 3)

---

## 2. Frontend Architecture: 3 React Applications, 7 Dashboards

Instead of building seven separate React codebases (which would duplicate authentication, routing, build pipelines, UI components, and API integration), the system uses **3 React applications** that deliver **7 role-specific dashboard experiences**.

```mermaid
flowchart LR
    subgraph Monorepo["Git Monorepo (Shared UI, Tokens, Validation, API Client)"]
        App1["React App 1: Platform Admin Console"]
        App2["React App 2: Organization Workspace"]
        App3["React App 3: Client Portal"]
    end

    App1 --> D1["Platform Dashboard (Super Admin)"]
    App2 --> D2["Owner Dashboard"]
    App2 --> D3["Admin Dashboard"]
    App2 --> D4["Project Manager Dashboard"]
    App2 --> D5["Team Leader Dashboard"]
    App2 --> D6["Developer Dashboard"]
    App3 --> D7["Client Dashboard"]

    App1 & App2 & App3 --> API["Django REST Framework API + JWT"]
    API --> DB[("MySQL Multi-Tenant DB")]
```

| React Application | Target Users | Core Modules |
| :--- | :--- | :--- |
| **1. Platform Admin Console** | Platform Super Admin, Platform Support Admin (future) | Platform Dashboard, Organization Management, Platform User Management, Subscription Management, Platform Analytics, Platform Audit Logs, Global Configuration, Support Management |
| **2. Organization Workspace** | Organization Owner, Organization Admin, Project Manager, Team Leader, Developer / Team Member | Role-Specific Dashboard, Organization Management, Employee Management, Department Management, Roles & Permissions, Project Management, Team Management, Task Management, Kanban Board, Milestones, Collaboration, Reports & Analytics, Settings |
| **3. Client Portal** | Client / External Viewer | Client Dashboard, My Projects, Project Progress, Milestones, Approved Deliverables, Feedback & Comments, Notifications, Client Profile |

### Initial Screen Inventory Planning Estimates
*Note: Final screen counts will be derived from the SRS and validated during Phase 6 (UI/UX Design).*
- **Platform Admin Console:** 10–15 screens
- **Organization Workspace:** 30–40 screens
- **Client Portal:** 7–10 screens
- **Total Estimate:** 47–65 screens (including tabs, modals, and reusable views)

---

## 3. Role Hierarchy & Detailed Responsibilities

The seven roles operate across **four distinct authorization levels**. Permissions and organizational policies—not a rigid reporting chain—determine what each user can access.

```mermaid
flowchart TD
    L1["LEVEL 1: PLATFORM<br/>Platform Super Admin"]
    L2A["LEVEL 2: ORGANIZATION<br/>Organization Owner"]
    L2B["LEVEL 2: ORGANIZATION<br/>Organization Admin"]
    L3A["LEVEL 3: PROJECT<br/>Project Manager"]
    L3B["LEVEL 3: PROJECT<br/>Team Leader"]
    L3C["LEVEL 3: PROJECT<br/>Developer / Team Member"]
    L4["LEVEL 4: EXTERNAL ACCESS<br/>Client"]

    L1 --> L2A
    L2A --> L2B
    L2B --> L3A
    L3A --> L3B
    L3B --> L3C
    L3A -.->|Publishes Deliverables| L4
```

### 3.1 Platform Super Admin (Level 1 — Platform)
- **Purpose:** Operates the SaaS platform itself (not an employee of customer organizations).
- **Key Rights:** View/activate/suspend organizations, manage platform operators, configure subscription plans, view platform usage and audit logs, manage global settings.
- **Security Boundary:** Does **not** have automatic unrestricted access to private customer files or project tasks; support access must go through an explicit, audited process.

### 3.2 Organization Owner (Level 2 — Organization)
- **Purpose:** Ultimate authority over a customer company's workspace (e.g., *ABC Technologies Pvt. Ltd.*).
- **Key Rights:** Configure organization profile and workspace policies, invite Organization Admins and employees, create departments and custom roles, view all company projects and reports, manage billing settings, and transfer ownership securely.

### 3.3 Organization Admin (Level 2 — Organization)
- **Purpose:** Manages day-to-day company operations.
- **Key Rights:** Invite/update/deactivate employees, assign departments and authorized roles, create projects (if permitted by policy), monitor employee allocation, and review administrative audit logs.
- **Restrictions:** Cannot transfer ownership, modify platform-wide settings, elevate own permissions, override protected Owner permissions, or access unrelated organizations.

### 3.4 Project Manager (Level 3 — Project)
- **Purpose:** Plans, organizes, and delivers assigned projects.
- **Key Rights:** Create/update assigned projects, allocate project members, assign Team Leaders, define milestones, create/assign tasks, set priorities/deadlines, monitor workloads/risks, generate project reports, and control client visibility of approved deliverables.
- **Restrictions:** Cannot manage platform users, modify organization-wide RBAC, or access unauthorized projects.

### 3.5 Team Leader (Level 3 — Project)
- **Purpose:** Coordinates developers and manages task execution.
- **Key Rights:** View assigned projects and team members, create and distribute tasks within authorized projects, update priorities, monitor deadlines, review submitted tasks, approve work or request changes, and escalate blockers.
- **Restrictions:** Cannot create organizations, manage global employees/roles, or modify project budgets/ownership.

### 3.6 Developer / Team Member (Level 3 — Project)
- **Purpose:** Executes assigned project work.
- **Key Rights:** View assigned projects and tasks, update own task status, add comments, upload deliverables, record working hours, report blockers, and submit work for review.
- **Restrictions:** Cannot assign tasks to others by default, delete projects, modify roles, or self-approve work when independent review is required.

### 3.7 Client (Level 4 — External Access)
- **Purpose:** External customer monitoring authorized projects and reviewing deliverables.
- **Key Rights:** View explicitly shared projects, approved milestones, and published progress reports; download approved deliverables; submit feedback and request clarifications.
- **Restrictions:** Cannot view internal team discussions, private employee details, internal task notes, unapproved documents, or other clients' projects.

---

## 4. End-to-End Business Workflow & Exception Handling

### 4.1 Happy-Path Lifecycle (Example: *E-Commerce Application*)
1. **Platform Onboarding (Super Admin):** Activates the customer organization's workspace.
2. **Company Setup (Organization Owner):** Configures company profile and invites Organization Admin.
3. **Employee Setup (Organization Admin):** Creates departments, invites employees, and assigns roles.
4. **Project Planning (Project Manager):** Creates the project, sets dates, allocates resources, and defines milestones.
5. **Task Distribution (Team Leader):** Breaks milestones into tasks and assigns developers/testers.
6. **Task Execution (Developer):** Completes tasks, uploads deliverables, and submits work for review.
7. **Quality Review (Team Leader):** Reviews submitted tasks, requests changes, or approves completion.
8. **Project Monitoring (Project Manager):** Tracks progress, risks, deadlines, and verifies milestones.
9. **External Review (Client):** Views published progress/deliverables, provides feedback, and accepts milestones.
10. **Project Closure (Project Manager):** Confirms completion, closes outstanding work, and archives the project.

> **Separation of Approvals:** Internal task approval (Developer -> Team Leader -> Project Manager) is strictly separated from external deliverable acceptance (Project Manager publishes -> Client reviews/accepts). Clients never approve internal developer tasks directly.

### 4.2 Required Exception Scenarios
The requirements and architecture must explicitly handle:
- Employee leaves the organization / User changes organization
- Project Manager changes / Developer is reassigned
- Project deadline is extended / Project is cancelled
- Task is blocked / Task is rejected during review
- Client requests changes on a published deliverable
- Organization subscription expires or organization is suspended
- User holds multiple roles across different projects

---

## 5. 15-Phase Development Roadmap

Development follows a strict gated lifecycle—**no coding begins until Phases 1–6 are reviewed and approved**.

| Phase | Name | Key Deliverables |
| :--- | :--- | :--- |
| **Phase 01** | **Product Discovery & Business Understanding** | Product Vision Document, Scope Document (In/Out of Scope), Business Objectives |
| **Phase 02** | **Requirements Gathering** | Requirements Catalogue, User Story Document, Use Case Document |
| **Phase 03** | **SRS Documentation** | Approved Software Requirements Specification (SRS) |
| **Phase 04** | **System Architecture & RBAC** | System Architecture Document, RBAC Matrix, Architecture Diagrams |
| **Phase 05** | **Database Design** | Complete ERD, Data Dictionary, MySQL Schema |
| **Phase 06** | **UI/UX Design** | Approved Screen Inventory, UI Design Files, Clickable Prototypes |
| **Phase 07** | **Development Environment & Foundation** | Git monorepo, 3 React skeletons, Django + MySQL setup, CI/CD foundation |
| **Phase 08** | **Authentication & Authorization** | JWT auth, password recovery, email verification, RBAC middleware |
| **Phase 09** | **Platform & Organization Management** | Super Admin console, org onboarding, employee/department/role management |
| **Phase 10** | **Project & Team Management** | Project lifecycle, memberships, team allocation, milestones |
| **Phase 11** | **Task & Workflow Management** | Tasks, subtasks, dependencies, Kanban boards, reviews, calendar, time tracking |
| **Phase 12** | **Collaboration & Client Portal** | Comments, attachments, mentions, notifications, client portal & feedback |
| **Phase 13** | **Reports & Analytics** | Role-specific org, project, workload, time, and milestone reports + exports |
| **Phase 14** | **Quality Assurance & Security** | Unit, integration, API, E2E, RBAC, tenant isolation, performance & security tests |
| **Phase 15** | **Deployment & Production Launch** | Cloud infrastructure, HTTPS, backups, monitoring, logging, smoke testing |

---

## 6. Vertical-Slice Development & Module Ownership

During Phases 7–13, features are built as **complete vertical slices** (DB schema -> Django models -> Serializers -> API views & permissions -> Postman tests -> React UI -> Integration -> Role restriction tests) rather than building the entire backend before the frontend.

### Module Ownership Matrix

| Business Module | Platform Admin (App 1) | Organization Workspace (App 2) | Client Portal (App 3) |
| :--- | :---: | :---: | :---: |
| **Authentication** | Yes | Yes | Yes |
| **Organization Onboarding** | Yes | Limited | No |
| **Organization Management** | Platform oversight | Yes | No |
| **Employee Management** | Platform operators | Yes | No |
| **RBAC** | Platform-level roles | Org & project roles | No administration |
| **Project Management** | Oversight | Yes | Read-only shared view |
| **Team & Task Management** | No routine access | Yes | No |
| **Kanban** | No | Yes | No |
| **Milestones** | Oversight if authorized | Yes | Published milestones |
| **Comments & Attachments** | No routine access | Internal discussions / files | Authorized feedback / published files |
| **Reports** | Platform metrics | Org & project reports | Published reports |
| **Audit Logs** | Platform logs | Organization logs | No |
| **Subscription Management** | Yes | View / manage own plan | No |

---

## 7. Governance, Traceability & Immediate Next Steps

### Five Core Living Documents
1. **SRS Document** — Defines *what* to build.
2. **Role-Permission Matrix** — Defines *who* can do *what*.
3. **Database Data Dictionary** — Defines *how* data is stored.
4. **API Specification** — Defines frontend–backend contracts.
5. **Test Case Document** — Defines *how* every feature is verified.

Every requirement must maintain end-to-end traceability (e.g., `FR-TASK-001` -> `PATCH /api/tasks/{id}/` -> `Developer Task Details UI` -> `TEST-TASK-001`).

### Immediate Next Milestone: Phase 1 — Product Discovery
Before moving to Phase 2, we must produce and approve:
- Product Vision Document & Problem Statement
- Business Objectives & Target Customer Analysis
- Competitor & Feature Analysis
- Product Scope (In-Scope vs. Out-of-Scope)
- Business Model, Stakeholders, and Initial Product Roadmap
