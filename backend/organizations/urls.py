from django.urls import path

from .views import (
    DepartmentDetailView,
    DepartmentListCreateView,
    MemberDetailView,
    MemberListCreateView,
    OrgAuditLogListView,
    OrgProfileView,
    OrgSetupView,
    RoleListCreateView,
)

urlpatterns = [
    path('setup/', OrgSetupView.as_view(), name='org-setup'),
    path('profile/', OrgProfileView.as_view(), name='org-profile'),
    path('departments/', DepartmentListCreateView.as_view(), name='org-departments'),
    path('departments/<int:pk>/', DepartmentDetailView.as_view(), name='org-department-detail'),
    path('roles/', RoleListCreateView.as_view(), name='org-roles'),
    path('members/', MemberListCreateView.as_view(), name='org-members'),
    path('members/<int:pk>/', MemberDetailView.as_view(), name='org-member-detail'),
    path('audit-logs/', OrgAuditLogListView.as_view(), name='org-audit-logs'),
]
