from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from organizations.permissions import IsPlatformAdmin
from .models import AuditLog, Organization, SubscriptionPlan
from .serializers import (
    AuditLogSerializer,
    OrganizationSerializer,
    OrganizationStatusSerializer,
    SubscriptionPlanSerializer,
)


class SubscriptionPlanListCreateView(generics.ListCreateAPIView):
    queryset = SubscriptionPlan.objects.all().order_by('price_monthly')
    serializer_class = SubscriptionPlanSerializer
    permission_classes = [IsPlatformAdmin]


class OrganizationListCreateView(generics.ListCreateAPIView):
    queryset = Organization.objects.select_related('owner', 'plan').all().order_by('-created_at')
    serializer_class = OrganizationSerializer
    permission_classes = [IsPlatformAdmin]


class OrganizationDetailView(generics.RetrieveUpdateAPIView):
    queryset = Organization.objects.select_related('owner', 'plan').all()
    serializer_class = OrganizationSerializer
    permission_classes = [IsPlatformAdmin]


class OrganizationStatusView(APIView):
    """Activate or suspend an organization and record an audit log."""

    permission_classes = [IsPlatformAdmin]

    def post(self, request, pk):
        org = get_object_or_404(Organization, pk=pk)
        serializer = OrganizationStatusSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        old_status = org.status
        org.status = serializer.validated_data['status']
        org.save(update_fields=['status', 'updated_at'])

        AuditLog.objects.create(
            organization=org,
            actor=request.user,
            action='organization.status_changed',
            target_type='Organization',
            target_id=org.id,
            metadata_json={'old_status': old_status, 'new_status': org.status},
        )
        return Response(OrganizationSerializer(org).data, status=status.HTTP_200_OK)


class PlatformAuditLogListView(generics.ListAPIView):
    queryset = AuditLog.objects.select_related('actor').all()
    serializer_class = AuditLogSerializer
    permission_classes = [IsPlatformAdmin]
