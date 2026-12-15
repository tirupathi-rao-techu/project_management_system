# Phase 01 — Product Discovery & Business Understanding

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Phase 02 (Requirements Gathering) begins only after this document is reviewed and approved.

---

## 1. Product Vision Document

**Vision Statement:**  
To build a commercial, multi-tenant SaaS Project Management System that unifies **platform-level SaaS operations**, **company-wide project & team execution**, and **transparent external client collaboration**—enforcing strict role-based access control (RBAC) and clean separation between internal task workflows and client-facing deliverable approvals.

### Core Value Proposition
- **For SaaS Operators:** Centralized multi-tenant onboarding, subscription management, and platform health monitoring without exposing private customer data.
- **For Organizations:** A structured workspace where Owners, Admins, Project Managers, Team Leaders, and Developers collaborate with clear accountability.
- **For External Clients:** A dedicated, restricted Client Portal to track published milestones, review approved deliverables, and provide feedback without seeing internal team noise.

---

## 2. Problem Statement

Growing software agencies, IT consultancies, and product companies struggle with fragmented tools:
1. **Disconnected Workflows:** Internal task tracking (Jira/Trello), team communication (Slack), and client updates (email/spreadsheets) live in separate silos.
2. **Blurred Approval Boundaries:** Mixing internal developer task reviews with external client sign-offs causes confusion, premature exposure of unfinished work, and scope creep.
3. **Weak Multi-Tenancy & RBAC:** Many off-the-shelf tools either lack granular organization-to-project permission boundaries or require complex enterprise plans for basic role separation.
4. **Lack of End-to-End Traceability:** Organizations struggle to connect high-level milestones, daily developer tasks, time tracking, and client-approved deliverables in one place.

---

## 3. Business Objectives

1. **Launch a Commercial-Grade Multi-Tenant SaaS:** Support multiple independent customer organizations on a single Django + MySQL backend with strict tenant data isolation.
2. **Deliver 7 Role-Specific Experiences Across 3 React Apps:** Minimize frontend duplication while giving each of the 7 roles a tailored dashboard and navigation experience.
3. **Enforce Strict Separation of Concerns:** Keep internal task approval (`Developer -> Team Leader -> Project Manager`) separate from external deliverable acceptance (`Project Manager -> Client`).
4. **Ensure Production Readiness:** Follow a gated 15-phase SDLC with full requirement-to-test traceability, automated testing, and cloud deployment.

---

## 4. Target Customer Analysis

| Segment | Description | Primary Pain Points |
| :--- | :--- | :--- |
| **Software & Digital Agencies** | Companies building custom web/mobile apps for external clients (e.g., *ABC Technologies*). | Need both internal sprint/task tracking and a clean client-facing portal. |
| **IT & Consulting Firms** | Multi-department organizations managing concurrent client projects. | Need department/employee management, workload visibility, and role-based access. |
| **Product & Engineering Teams** | Internal teams managing milestones, Kanban boards, and developer workloads. | Need structured task reviews, blocker escalation, and time tracking. |
| **External Clients** | Customers commissioning projects from agencies/firms. | Need visibility into progress, milestones, and approved deliverables without technical clutter. |

---

## 5. Competitor & Feature Analysis

| Competitor | Strengths | Gaps / Our Differentiation |
| :--- | :--- | :--- |
| **Jira** | Powerful issue tracking & Kanban. | Steep learning curve; no built-in external Client Portal with separated deliverable approval. |
| **Trello / Asana** | Simple UI and task boards. | Weak multi-tenant SaaS/org-level RBAC and limited separation between internal and client workflows. |
| **Basecamp** | Good client communication. | Lacks structured engineering workflows (task reviews, dependencies, granular RBAC). |
| **Our Product** | **3-app architecture** (Platform Console, Org Workspace, Client Portal), **7-role RBAC**, and **strict internal vs. client approval separation**. | Built specifically for multi-tenant SaaS operations and agency-to-client delivery. |

---

## 6. Product Scope

### In-Scope (MVP & Core SaaS Platform)
- **Platform Admin Console:** Organization onboarding, activation/suspension, subscription plans, platform analytics, and audit logs.
- **Organization Workspace:** Organization profile, departments, employees, custom RBAC, project lifecycle, team allocation, milestones, tasks, subtasks, Kanban boards, task reviews, time tracking, internal comments/attachments, and role-specific reports.
- **Client Portal:** Client invitations, shared project overview, published milestones, approved deliverables, client feedback/comments, and notifications.
- **Security & Multi-Tenancy:** JWT authentication, tenant data isolation, and object-level permission checks.

### Out-of-Scope (Initial Release)
- Native mobile apps (iOS / Android) — *responsive web only initially*.
- Real-time video/audio calling or built-in chatrooms.
- Automated payroll, invoicing, or accounting integrations (beyond basic subscription plan management).
- Third-party Git/CI integrations (GitHub/GitLab webhooks) — *planned for post-launch*.

---

## 7. Project Assumptions & Constraints

### Assumptions
- Customer organizations will access the platform via modern web browsers.
- Each organization manages its own employees, departments, and project assignments.
- A single user may hold different roles across different projects within an organization.

### Constraints
- **Architecture:** 3 React applications (monorepo), 1 Django REST Framework backend, 1 MySQL database.
- **Process:** No application code (Phase 7+) will be written until Phases 1–6 are completed and approved.
- **Security:** Platform Super Admins cannot view private customer files or project tasks by default without an audited support process.

---

## 8. Business Model & Stakeholders

- **Business Model:** B2B SaaS subscription model (tiered plans per organization based on active users, projects, and storage).
- **Key Stakeholders:**
  - **Platform Provider (Super Admin):** Operates, monitors, and bills the SaaS platform.
  - **Customer Organization (Owner & Admin):** Purchases subscription, configures workspace, manages staff.
  - **Delivery Team (Project Manager, Team Leader, Developer):** Plans and executes projects.
  - **External Client:** Reviews progress and accepts deliverables.

---

## 9. Phase 1 Completion Criteria

- [x] Product Vision and Problem Statement defined.
- [x] Business Objectives and Target Customers identified.
- [x] Competitor landscape analyzed.
- [x] In-Scope and Out-of-Scope boundaries established.
- [x] Assumptions, Constraints, and Stakeholders documented.
- [ ] **User Review & Approval** to proceed to **Phase 02 — Requirements Gathering**.
