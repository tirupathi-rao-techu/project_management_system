from django.db.models import Q
from django.utils.text import slugify
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from platform_admin.models import AuditLog, Organization
from platform_admin.serializers import AuditLogSerializer
from .models import Department, OrganizationMember, Role
from .permissions import IsOrgOwner, IsOrgOwnerOrAdmin
from .serializers import (
    DepartmentSerializer,
    OrganizationMemberSerializer,
    OrgProfileSerializer,
    RoleSerializer,
)


class OrgSetupView(APIView):
    """Allow an authenticated user to register a new organization (pending Super Admin activation)."""

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        name = (request.data.get('name') or '').strip()
        if not name:
            return Response({'detail': 'Organization name is required.'}, status=status.HTTP_400_BAD_REQUEST)

        base_slug = slugify(name) or 'org'
        slug = base_slug
        counter = 1
        while Organization.objects.filter(slug=slug).exists():
            slug = f'{base_slug}-{counter}'
            counter += 1

        org = Organization.objects.create(
            name=name,
            slug=slug,
            owner=request.user,
            status=Organization.Status.PENDING,
        )
        owner_role = Role.objects.create(
            organization=org,
            name='Organization Owner',
            permissions_json={'all': True},
        )
        OrganizationMember.objects.create(
            organization=org,
            user=request.user,
            role=owner_role,
            status=OrganizationMember.Status.ACTIVE,
        )
        return Response(OrgProfileSerializer(org).data, status=status.HTTP_201_CREATED)


class OrgProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = OrgProfileSerializer
    permission_classes = [IsOrgOwner]

    def get_object(self):
        return self.request.organization


class DepartmentListCreateView(generics.ListCreateAPIView):
    serializer_class = DepartmentSerializer
    permission_classes = [IsOrgOwnerOrAdmin]

    def get_queryset(self):
        return Department.objects.filter(organization=self.request.organization).order_by('name')

    def perform_create(self, serializer):
        serializer.save(organization=self.request.organization)


class DepartmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = DepartmentSerializer
    permission_classes = [IsOrgOwnerOrAdmin]

    def get_queryset(self):
        return Department.objects.filter(organization=self.request.organization)


class RoleListCreateView(generics.ListCreateAPIView):
    serializer_class = RoleSerializer
    permission_classes = [IsOrgOwnerOrAdmin]

    def get_queryset(self):
        return Role.objects.filter(
            Q(organization=self.request.organization) | Q(organization__isnull=True)
        ).order_by('name')

    def perform_create(self, serializer):
        serializer.save(organization=self.request.organization)


class MemberListCreateView(generics.ListCreateAPIView):
    serializer_class = OrganizationMemberSerializer
    permission_classes = [IsOrgOwnerOrAdmin]

    def get_queryset(self):
        return (
            OrganizationMember.objects.select_related('user', 'department', 'role')
            .filter(organization=self.request.organization)
            .order_by('-joined_at')
        )

    def perform_create(self, serializer):
        member = serializer.save(organization=self.request.organization)
        AuditLog.objects.create(
            organization=self.request.organization,
            actor=self.request.user,
            action='member.invited',
            target_type='OrganizationMember',
            target_id=member.id,
            metadata_json={'user_id': member.user_id, 'role': member.role.name},
        )


class MemberDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = OrganizationMemberSerializer
    permission_classes = [IsOrgOwnerOrAdmin]

    def get_queryset(self):
        return OrganizationMember.objects.select_related('user', 'department', 'role').filter(
            organization=self.request.organization
        )

    def perform_update(self, serializer):
        member = serializer.save()
        AuditLog.objects.create(
            organization=self.request.organization,
            actor=self.request.user,
            action='member.updated',
            target_type='OrganizationMember',
            target_id=member.id,
            metadata_json={'status': member.status, 'role': member.role.name},
        )


class OrgAuditLogListView(generics.ListAPIView):
    serializer_class = AuditLogSerializer
    permission_classes = [IsOrgOwnerOrAdmin]

    def get_queryset(self):
        return AuditLog.objects.select_related('actor').filter(
            organization=self.request.organization
        )
