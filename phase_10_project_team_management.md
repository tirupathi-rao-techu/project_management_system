# Phase 10 — Project & Team Management

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Implementation of Phase 10 (Backend + Frontend) begins once you approve this plan.

---

## 1. Scope & Objectives

Phase 10 implements **Project Lifecycle Management**, **Project Team Allocation**, and **Milestones** across:
- **Backend (`projects/`):** Models, serializers, RBAC permissions, and `APIView`/`GenericAPIView` endpoints.
- **Frontend (`frontend/org-workspace/src/pages/`):** Dedicated modular pages wired to every Phase 10 API.

---

## 2. Database Models (`projects/models.py`)

- **`Project` (`projects`):** `organization` (FK), `project_code`, `name`, `description`, `manager` (FK -> `User`), `start_date`, `end_date`, `status` (`planned`, `active`, `on_hold`, `completed`, `cancelled`), `created_at`, `updated_at`. *Unique: `(organization, project_code)`*.
- **`ProjectMember` (`project_members`):** `project` (FK), `user` (FK -> `User`), `project_role` (`project_manager`, `team_leader`, `developer`, `client`), `assigned_at`. *Unique: `(project, user)`*.
- **`Milestone` (`milestones`):** `organization` (FK), `project` (FK), `title`, `due_date`, `status` (`pending`, `in_progress`, `completed`), `is_published_to_client` (Boolean).

---

## 3. Backend API Endpoints (`/api/projects/`)

| Endpoint | Method(s) | View Type | Permission |
| :--- | :--- | :--- | :--- |
| `/api/projects/` | `GET`, `POST` | `ListCreateAPIView` | `IsOrgMember` (create: Owner/Admin/PM) |
| `/api/projects/<id>/` | `GET`, `PATCH`, `DELETE` | `RetrieveUpdateDestroyAPIView` | `IsProjectMember` (edit: Owner/PM) |
| `/api/projects/<id>/members/` | `GET`, `POST` | `ListCreateAPIView` | `IsProjectMember` (add: Owner/PM) |
| `/api/projects/<id>/members/<member_id>/` | `PATCH`, `DELETE` | `RetrieveUpdateDestroyAPIView` | `IsOrgOwnerOrPM` |
| `/api/projects/<id>/milestones/` | `GET`, `POST` | `ListCreateAPIView` | `IsProjectMember` (create: Owner/PM) |
| `/api/projects/<id>/milestones/<milestone_id>/` | `PATCH`, `DELETE` | `RetrieveUpdateDestroyAPIView` | `IsOrgOwnerOrPM` |

---

## 4. Frontend Pages (`frontend/org-workspace/src/pages/`)

1. **`ProjectsPage.jsx` (`/projects`):** List organization projects, filter by status, and create a new project (with unique `project_code`).
2. **`ProjectDetailPage.jsx` (`/projects/:id`):** View/edit project details, manage project lifecycle status, and navigate to team & milestones.
3. **`ProjectTeamPage.jsx` (`/projects/:id/team`):** Allocate organization employees to the project with a `project_role` (`project_manager`, `team_leader`, `developer`, `client`) and remove members.
4. **`MilestonesPage.jsx` (`/projects/:id/milestones`):** Create, update, complete, and toggle `is_published_to_client` on project milestones.

---

## 5. Phase 10 Completion Criteria

- [ ] `Project`, `ProjectMember`, and `Milestone` models + migrations created.
- [ ] All `/api/projects/*` endpoints implemented using `GenericAPIView` and verified with `manage.py check`.
- [ ] All 4 frontend pages (`ProjectsPage`, `ProjectDetailPage`, `ProjectTeamPage`, `MilestonesPage`) wired to the backend APIs.
- [ ] **User Approval** to begin Phase 10 implementation.
