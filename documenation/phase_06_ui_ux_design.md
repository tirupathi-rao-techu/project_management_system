# Phase 06 — UI/UX Design

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Phase 06 is the final pre-coding gate. Once approved, we move to **Phase 07 — Development Environment & Foundation**.

---

## 1. Design System & Layout Architecture

- **Framework:** HTML5, CSS3, Bootstrap 5 (shared theme & CSS variables in `frontend/shared/`).
- **Layout Pattern:** Collapsible left sidebar navigation + top header bar (user profile, notifications, active organization badge) + main content area.
- **Responsive Breakpoints:** Desktop (`>=1200px`), Tablet (`768px–1199px`), Mobile (`<768px` with off-canvas sidebar).
- **Accessibility:** WCAG 2.1 AA contrast ratios, keyboard-navigable modals/tables, semantic `<main>`, `<nav>`, and `aria-label` attributes.

---

## 2. Approved Screen Inventory (50 Screens Total)

### 2.1 App 1 — Platform Admin Console (10 Screens)
1. Platform Login & 2FA/Verification
2. Platform Dashboard (Org & User KPIs)
3. Organization List & Search
4. Organization Detail & Activation/Suspension
5. Subscription Plans Management
6. Platform Operators List & Invite
7. Platform Analytics & Usage Metrics
8. Platform Audit Logs
9. Global System Settings
10. Platform Support Requests

### 2.2 App 2 — Organization Workspace (32 Screens)
- **Auth & Onboarding (4):** Login, Register/Verify Email, Forgot/Reset Password, Organization Setup Wizard.
- **Role-Specific Dashboards (5):** Owner Dashboard, Admin Dashboard, Project Manager Dashboard, Team Leader Dashboard, Developer Dashboard.
- **Organization & HR (6):** Organization Profile, Departments List/Modal, Employees List, Invite/Edit Employee, Custom Roles & Permissions Matrix, Organization Audit Logs.
- **Projects & Teams (6):** Projects List, Create/Edit Project, Project Overview & Settings, Project Team Allocation, Milestones List & Detail, Project Calendar.
- **Tasks & Execution (6):** My Tasks List, Project Kanban Board, Task Detail Drawer/Page (Subtasks, Dependencies, Comments, Attachments), Task Review Queue (Team Leader), Time Tracking & Logs, Blocker Escalation View.
- **Reports & Settings (5):** Organization Reports, Project Progress Reports, Employee Workload Report, Notifications Center, User Profile & Account Settings.

### 2.3 App 3 — Client Portal (8 Screens)
1. Client Login & Invitation Acceptance
2. Client Dashboard (Shared Projects Summary)
3. My Projects List
4. Project Progress & Overview (Read-Only)
5. Published Milestones View
6. Approved Deliverables & Downloads
7. Client Feedback & Comments Thread
8. Client Notifications & Profile Settings

---

## 3. Role-Based Navigation & User Journeys

- **Platform Super Admin:** Logs into `admin.*` -> Reviews pending organizations -> Activates workspace -> Monitors usage & audit logs.
- **Organization Owner / Admin:** Logs into `app.*` -> Sets up departments & invites employees -> Assigns roles -> Monitors company-wide projects.
- **Project Manager:** Opens PM Dashboard -> Creates project & milestones -> Allocates Team Leader & Developers -> Publishes approved deliverables to Client Portal.
- **Team Leader:** Opens TL Dashboard -> Breaks milestones into tasks -> Assigns Developers -> Reviews `In Review` tasks -> Approves or requests changes.
- **Developer:** Opens Developer Dashboard / Kanban -> Moves task to `In Progress` -> Logs hours & uploads files -> Submits for review.
- **Client:** Logs into `clients.*` -> Views shared project progress -> Downloads approved deliverables -> Submits feedback.

---

## 4. Phase 6 Completion Criteria

- [x] Shared Bootstrap design system and layout pattern defined.
- [x] Screen inventory finalized across all 3 React applications (50 screens).
- [x] Role-based navigation and user journeys mapped for all 7 roles.
- [ ] **User Review & Approval** to complete Phases 01–06 and begin **Phase 07 — Development Environment & Foundation**.
