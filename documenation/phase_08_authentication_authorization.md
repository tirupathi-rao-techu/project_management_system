# Phase 08 — Authentication & Authorization

> **Status:** Implemented (run `manage.py migrate` locally against MySQL)

---

## 1. Settings & Middleware (`backend/config/settings.py`)

- Registered `rest_framework`, `rest_framework_simplejwt`, `corsheaders`, `drf_spectacular`, and all 6 local apps.
- Enabled `CorsMiddleware` with `CORS_ALLOWED_ORIGINS` loaded from `.env`.
- Configured `AUTH_USER_MODEL = 'accounts.User'`.
- Configured `JWTAuthentication` as the default DRF authentication class, `IsAuthenticated` as the default permission class, and `AutoSchema` for OpenAPI/Swagger.
- Configured `MEDIA_URL = '/media/'` and `MEDIA_ROOT = BASE_DIR / 'media'` for local file storage.

---

## 2. Custom User Model (`backend/accounts/models.py`)

- **`User` (`users` table):**
  - `email` (unique, `USERNAME_FIELD`)
  - `full_name`
  - `is_platform_admin`
  - `is_email_verified`
  - `is_active`, `is_staff`, `created_at`, `updated_at`
- **`UserManager`:** Handles `create_user` and `create_superuser` with normalized email addresses.

---

## 3. Auth Endpoints (`backend/accounts/views.py` & `urls.py`)

All endpoints are built using DRF `APIView` and `GenericAPIView`:

| Endpoint | Method(s) | View Class | Permission |
| :--- | :--- | :--- | :--- |
| `/api/auth/register/` | `POST` | `RegisterView (CreateAPIView)` | `AllowAny` |
| `/api/auth/login/` | `POST` | `TokenObtainPairView` | `AllowAny` |
| `/api/auth/refresh/` | `POST` | `TokenRefreshView` | `AllowAny` |
| `/api/auth/profile/` | `GET`, `PATCH` | `ProfileView (RetrieveUpdateAPIView)` | `IsAuthenticated` |
| `/api/auth/change-password/` | `POST` | `ChangePasswordView (APIView)` | `IsAuthenticated` |
| `/api/docs/` | `GET` | `SpectacularSwaggerView` | `AllowAny` |

---

## 4. Verification

- Generated initial migration: `backend/accounts/migrations/0001_initial.py`.
- Ran `manage.py check` -> `System check identified no issues (0 silenced).`
