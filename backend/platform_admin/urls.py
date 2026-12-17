from django.urls import path

from .views import (
    OrganizationDetailView,
    OrganizationListCreateView,
    OrganizationStatusView,
    PlatformAuditLogListView,
    SubscriptionPlanListCreateView,
)

urlpatterns = [
    path('plans/', SubscriptionPlanListCreateView.as_view(), name='platform-plans'),
    path('organizations/', OrganizationListCreateView.as_view(), name='platform-organizations'),
    path('organizations/<int:pk>/', OrganizationDetailView.as_view(), name='platform-organization-detail'),
    path('organizations/<int:pk>/status/', OrganizationStatusView.as_view(), name='platform-organization-status'),
    path('audit-logs/', PlatformAuditLogListView.as_view(), name='platform-audit-logs'),
]
