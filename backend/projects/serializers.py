from rest_framework import serializers

from .models import Milestone, Project, ProjectMember


class ProjectSerializer(serializers.ModelSerializer):
    manager_email = serializers.EmailField(source='manager.email', read_only=True)

    class Meta:
        model = Project
        fields = (
            'id',
            'project_code',
            'name',
            'description',
            'manager',
            'manager_email',
            'start_date',
            'end_date',
            'status',
            'created_at',
            'updated_at',
        )
        read_only_fields = ('id', 'created_at', 'updated_at')


class ProjectMemberSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(source='user.email', read_only=True)
    full_name = serializers.CharField(source='user.full_name', read_only=True)

    class Meta:
        model = ProjectMember
        fields = ('id', 'user', 'email', 'full_name', 'project_role', 'assigned_at')
        read_only_fields = ('id', 'assigned_at')


class MilestoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Milestone
        fields = ('id', 'title', 'due_date', 'status', 'is_published_to_client', 'created_at')
        read_only_fields = ('id', 'created_at')
