# Phase 02 — Requirements Gathering

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Phase 03 (SRS Documentation) begins only after this document is reviewed and approved.

---

## 1. User Roles & Authorization Levels

1. **Platform Super Admin (Level 1 — Platform):** Operates the SaaS platform, manages organizations, subscriptions, and platform-level audit logs.
2. **Organization Owner (Level 2 — Organization):** Owns the company workspace, configures policies, invites Admins, and manages billing/ownership.
3. **Organization Admin (Level 2 — Organization):** Manages day-to-day company operations, employees, departments, and authorized roles.
4. **Project Manager (Level 3 — Project):** Plans projects, allocates teams, defines milestones, monitors risks, and publishes client deliverables.
5. **Team Leader (Level 3 — Project):** Distributes tasks, monitors team workload, reviews submitted tasks, and escalates blockers.
6. **Developer / Team Member (Level 3 — Project):** Executes assigned tasks, logs time, uploads deliverables, and submits work for review.
7. **Client (Level 4 — External):** Views shared projects, published milestones, and approved deliverables; provides feedback.

---

## 2. Functional Requirements Catalogue

### 2.1 Authentication & Multi-Tenancy (`FR-AUTH`)
- **FR-AUTH-001:** Users must authenticate via email/password and receive JWT access and refresh tokens.
- **FR-AUTH-002:** System must support password recovery (email reset link) and email verification for new accounts.
- **FR-AUTH-003:** Every API request in the Organization Workspace and Client Portal must be scoped to the user's authorized organization(s) (tenant isolation).

### 2.2 Platform Administration (`FR-PLAT`)
- **FR-PLAT-001:** Platform Super Admin must be able to view, activate, and suspend customer organizations.
- **FR-PLAT-002:** Platform Super Admin must be able to configure subscription plans and monitor organization usage.
- **FR-PLAT-003:** Platform Super Admin must not have default unrestricted access to private customer files or tasks; support access requires an explicit, audited process.

### 2.3 Organization & Employee Management (`FR-ORG`)
- **FR-ORG-001:** Organization Owner must be able to configure organization profile, workspace policies, and transfer ownership securely.
- **FR-ORG-002:** Organization Owner and Admin must be able to create/manage departments and invite, update, or deactivate employees.
- **FR-ORG-003:** Organization Owner/Admin must be able to assign organizational and project-level roles within their authorized limits.

### 2.4 Project & Milestone Management (`FR-PROJ`)
- **FR-PROJ-001:** Authorized users (Owner, Admin, PM) must be able to create projects with a unique project code per organization, name, description, start/end dates, status, and assigned Project Manager.
- **FR-PROJ-002:** Project Manager must be able to allocate team members, assign Team Leaders, and define project milestones.
- **FR-PROJ-003:** Unauthorized users attempting to create or modify projects outside their scope must receive a `403 Forbidden` response.

### 2.5 Task & Workflow Management (`FR-TASK`)
- **FR-TASK-001:** Project Manager and Team Leader must be able to create tasks, subtasks, and dependencies, and assign them to eligible project members.
- **FR-TASK-002:** Assigned Developers must be able to update task status (`To Do` -> `In Progress` -> `In Review`), log working hours, upload files, and add comments.
- **FR-TASK-003:** Team Leader must be able to review submitted tasks and either approve them (`Done`) or request changes (`Changes Requested`).

### 2.6 Client Portal & Collaboration (`FR-CLIENT`)
- **FR-CLIENT-001:** Project Manager must be able to invite external Clients to specific projects and control which milestones/deliverables are published.
- **FR-CLIENT-002:** Clients must be able to view only explicitly shared projects, published milestones, and approved deliverables, and submit feedback/comments.
- **FR-CLIENT-003:** Clients must never see internal team discussions, internal task notes, or unapproved documents.

### 2.7 Reports & Audit Logs (`FR-REP`)
- **FR-REP-001:** Role-specific dashboards and reports must display organization metrics, project progress, employee workload, and time logs.
- **FR-REP-002:** Critical actions (role changes, organization suspension, ownership transfer, deliverable publishing) must be recorded in immutable audit logs.

---

## 3. Non-Functional Requirements

- **Security:** Passwords hashed with bcrypt/Argon2; JWT with short-lived access tokens and rotation; HTTPS enforced in production; strict RBAC middleware and object-level permission checks.
- **Multi-Tenancy:** Zero cross-tenant data leakage; all organization-scoped queries filtered by `organization_id`.
- **Performance:** Standard API responses under 300ms; paginated listings for tasks, employees, and audit logs.
- **Scalability:** Stateless Django REST APIs ready for horizontal scaling; React apps built as independent static bundles.
- **Usability:** Responsive UI (Bootstrap) across desktop and tablet viewports.

---

## 4. User Stories (By Role)

- **Platform Super Admin:** *"As a Super Admin, I want to activate or suspend an organization's workspace so that I can enforce subscription and compliance policies."*
- **Organization Owner:** *"As an Organization Owner, I want to create departments and invite an Organization Admin so that I can delegate daily operations."*
- **Organization Admin:** *"As an Organization Admin, I want to invite employees and assign their roles so that they can access their authorized workspaces."*
- **Project Manager:** *"As a Project Manager, I want to define milestones and publish approved deliverables to the Client Portal so that the client can review progress without seeing internal drafts."*
- **Team Leader:** *"As a Team Leader, I want to review completed developer tasks and approve or request changes so that code/work quality is maintained."*
- **Developer:** *"As a Developer, I want to view my assigned tasks on a Kanban board, log hours, and submit work for review so that my team knows my progress."*
- **Client:** *"As a Client, I want to view published milestones and download approved deliverables so that I can track project delivery and provide feedback."*

---

## 5. Core Use Cases

### UC-01: Organization Onboarding & Setup
1. Super Admin activates the newly registered organization.
2. Organization Owner logs in, completes the company profile, and invites an Organization Admin.
3. Organization Admin creates departments, invites employees, and assigns roles.

### UC-02: Project Planning & Task Execution
1. Project Manager creates a project, assigns a Team Leader and Developers, and defines milestones.
2. Team Leader breaks milestones into tasks and assigns them to Developers.
3. Developer moves task to `In Progress`, uploads work, logs hours, and submits for `In Review`.
4. Team Leader reviews and marks `Done` (or returns with comments).

### UC-03: Deliverable Publishing & Client Acceptance
1. Project Manager verifies completed milestone and marks deliverables as `Published to Client`.
2. Client logs into the Client Portal, downloads the deliverable, and submits approval or change requests.

---

## 6. Business Rules & Exception Scenarios

### Key Business Rules
- **BR-01:** Every project must belong to exactly one organization and have a unique project code within that organization.
- **BR-02:** Internal task approval (`Developer -> Team Leader`) is strictly separated from external client deliverable acceptance (`Project Manager -> Client`).
- **BR-03:** A Developer cannot self-approve a task when independent review is required.
- **BR-04:** An Organization Admin cannot elevate their own permissions or override protected Owner permissions.

### Exception Scenarios to Handle
1. **Employee leaves organization:** Account deactivated; assigned tasks flagged for reassignment by Team Leader/PM.
2. **Project Manager changes:** Ownership of project transferred to new PM with audit log entry.
3. **Developer reassigned:** Active tasks reassigned; historical time logs preserved.
4. **Project deadline extended / Project cancelled:** Status updated; notifications sent to team and (if applicable) client.
5. **Task blocked / rejected during review:** Status set to `Blocked` or `Changes Requested` with mandatory reason/comment.
6. **Client requests changes:** Deliverable status updated; PM creates follow-up tasks for the team.
7. **Organization subscription expires / suspended:** Workspace access restricted; read-only or suspended state enforced.
8. **User holds multiple roles:** Permissions evaluated per organization and per project context.

---

## 7. Phase 2 Completion Criteria

- [x] All 7 user roles and responsibilities documented.
- [x] Functional and Non-Functional Requirements catalogued.
- [x] User Stories and Core Use Cases defined.
- [x] Business Rules and Exception Scenarios documented.
- [ ] **User Review & Approval** to proceed to **Phase 03 — SRS Documentation**.
