# Phase 09 — Platform & Organization Management

> **Status:** Draft for Review & Approval  
> **Gate Rule:** Implementation of Phase 09 models, serializers, and `APIView`/`GenericAPIView` endpoints begins only after you confirm this plan.

---

## 1. Scope & Objectives

Phase 09 implements **multi-tenant organization onboarding**, **platform-level administration**, and **organization-level HR/RBAC management** across:
- `platform_admin/` — Platform Super Admin operations (plans, organizations, platform audit logs)
- `organizations/` — Organization Owner & Admin operations (company profile, departments, employees, custom roles, org audit logs)

---

## 2. Database Models to Implement

### 2.1 `platform_admin/models.py`
- **`SubscriptionPlan` (`subscription_plans`):** `name`, `max_users`, `max_projects`, `price_monthly`, `is_active`, `created_at`.
- **`Organization` (`organizations`):** `name`, `slug` (unique), `owner` (FK -> `User`), `plan` (FK -> `SubscriptionPlan`), `status` (`pending`, `active`, `suspended`), `created_at`, `updated_at`.
- **`AuditLog` (`audit_logs`):** `organization` (FK -> `Organization`, nullable for platform logs), `actor` (FK -> `User`), `action`, `target_type`, `target_id`, `metadata_json`, `created_at`.

### 2.2 `organizations/models.py`
- **`Department` (`departments`):** `organization` (FK), `name`. *Unique: `(organization, name)`*.
- **`Role` (`roles`):** `organization` (FK, nullable for system defaults), `name`, `permissions_json` (JSON).
- **`OrganizationMember` (`organization_members`):** `organization` (FK), `user` (FK -> `User`), `department` (FK, nullable), `role` (FK -> `Role`), `status` (`invited`, `active`, `deactivated`), `joined_at`. *Unique: `(organization, user)`*.

---

## 3. API Endpoints (`APIView` & `GenericAPIView`)

### 3.1 Platform Admin Endpoints (`/api/platform/`)
| Endpoint | Method(s) | View Type | Permission |
| :--- | :--- | :--- | :--- |
| `/api/platform/plans/` | `GET`, `POST` | `ListCreateAPIView` | `IsPlatformAdmin` |
| `/api/platform/organizations/` | `GET`, `POST` | `ListCreateAPIView` | `IsPlatformAdmin` |
| `/api/platform/organizations/<id>/` | `GET`, `PATCH` | `RetrieveUpdateAPIView` | `IsPlatformAdmin` |
| `/api/platform/organizations/<id>/status/` | `POST` | `APIView` | `IsPlatformAdmin` (activate/suspend + audit log) |
| `/api/platform/audit-logs/` | `GET` | `ListAPIView` | `IsPlatformAdmin` |

### 3.2 Organization Workspace Endpoints (`/api/org/`)
| Endpoint | Method(s) | View Type | Permission |
| :--- | :--- | :--- | :--- |
| `/api/org/profile/` | `GET`, `PATCH` | `RetrieveUpdateAPIView` | `IsOrgOwner` |
| `/api/org/departments/` | `GET`, `POST` | `ListCreateAPIView` | `IsOrgOwnerOrAdmin` |
| `/api/org/departments/<id>/` | `GET`, `PATCH`, `DELETE` | `RetrieveUpdateDestroyAPIView` | `IsOrgOwnerOrAdmin` |
| `/api/org/roles/` | `GET`, `POST` | `ListCreateAPIView` | `IsOrgOwnerOrAdmin` |
| `/api/org/members/` | `GET`, `POST` | `ListCreateAPIView` | `IsOrgOwnerOrAdmin` (invite employee) |
| `/api/org/members/<id>/` | `GET`, `PATCH` | `RetrieveUpdateAPIView` | `IsOrgOwnerOrAdmin` (update role/dept/deactivate) |
| `/api/org/audit-logs/` | `GET` | `ListAPIView` | `IsOrgOwnerOrAdmin` |

---

## 4. Key Security & Business Rules

1. **Tenant Isolation:** Every `/api/org/*` queryset filters strictly by `request.organization`.
2. **Admin Guardrails:** Organization Admins cannot modify Owner permissions, elevate their own role, or transfer ownership.
3. **Auditability:** Organization activation/suspension, role changes, and employee deactivation automatically write to `AuditLog`.

---

## 5. Frontend Screens (Vertical-Slice UI)

### 5.1 Platform Admin Console (`frontend/platform-admin`)
- Platform Login (JWT)
- Platform Dashboard (KPIs)
- Organizations List & Activation/Suspension
- Subscription Plans Management
- Platform Audit Logs

### 5.2 Organization Workspace (`frontend/org-workspace`)
- Workspace Login (JWT)
- Organization Profile Settings
- Departments Management
- Employees / Members Management (Invite, Role/Dept Assignment, Deactivate)
- Custom Roles & Organization Audit Logs

---

## 6. Phase 9 Completion Criteria

- [ ] Models and migrations created for `platform_admin` and `organizations`.
- [ ] Custom DRF permission classes (`IsPlatformAdmin`, `IsOrgOwner`, `IsOrgOwnerOrAdmin`) implemented.
- [ ] All `APIView` / `GenericAPIView` endpoints wired and verified with `manage.py check`.
- [ ] Frontend screens in `platform-admin` and `org-workspace` connected to the Phase 09 APIs.
- [ ] **User Confirmation** to begin Phase 09 implementation.
