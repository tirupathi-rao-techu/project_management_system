from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions

from organizations.permissions import get_active_membership
from .models import Milestone, Project, ProjectMember
from .serializers import MilestoneSerializer, ProjectMemberSerializer, ProjectSerializer


class IsOrgMember(permissions.BasePermission):
    """Allow access to active members of the organization."""

    def has_permission(self, request, view):
        membership = get_active_membership(request.user)
        if not membership:
            return False
        request.organization = membership.organization
        return True


class ProjectListCreateView(generics.ListCreateAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [IsOrgMember]

    def get_queryset(self):
        return Project.objects.select_related('manager').filter(
            organization=self.request.organization
        )

    def perform_create(self, serializer):
        project = serializer.save(organization=self.request.organization)
        ProjectMember.objects.get_or_create(
            project=project,
            user=project.manager,
            defaults={'project_role': ProjectMember.ProjectRole.PROJECT_MANAGER},
        )


class ProjectDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [IsOrgMember]

    def get_queryset(self):
        return Project.objects.select_related('manager').filter(
            organization=self.request.organization
        )


class ProjectMemberListCreateView(generics.ListCreateAPIView):
    serializer_class = ProjectMemberSerializer
    permission_classes = [IsOrgMember]

    def get_project(self):
        return get_object_or_404(
            Project, pk=self.kwargs['project_id'], organization=self.request.organization
        )

    def get_queryset(self):
        return ProjectMember.objects.select_related('user').filter(project=self.get_project())

    def perform_create(self, serializer):
        serializer.save(project=self.get_project())


class ProjectMemberDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ProjectMemberSerializer
    permission_classes = [IsOrgMember]

    def get_queryset(self):
        return ProjectMember.objects.select_related('user').filter(
            project_id=self.kwargs['project_id'],
            project__organization=self.request.organization,
        )


class MilestoneListCreateView(generics.ListCreateAPIView):
    serializer_class = MilestoneSerializer
    permission_classes = [IsOrgMember]

    def get_project(self):
        return get_object_or_404(
            Project, pk=self.kwargs['project_id'], organization=self.request.organization
        )

    def get_queryset(self):
        return Milestone.objects.filter(project=self.get_project())

    def perform_create(self, serializer):
        serializer.save(
            organization=self.request.organization,
            project=self.get_project(),
        )


class MilestoneDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = MilestoneSerializer
    permission_classes = [IsOrgMember]

    def get_queryset(self):
        return Milestone.objects.filter(
            project_id=self.kwargs['project_id'],
            organization=self.request.organization,
        )
