from django.contrib.auth import get_user_model
from rest_framework import serializers

from platform_admin.models import Organization
from .models import Department, OrganizationMember, Role

User = get_user_model()


class OrgProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Organization
        fields = ('id', 'name', 'slug', 'status', 'plan', 'created_at', 'updated_at')
        read_only_fields = ('id', 'slug', 'status', 'plan', 'created_at', 'updated_at')


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = ('id', 'name', 'created_at')
        read_only_fields = ('id', 'created_at')


class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = ('id', 'name', 'permissions_json', 'created_at')
        read_only_fields = ('id', 'created_at')


class OrganizationMemberSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(source='user.email', read_only=True)
    full_name = serializers.CharField(source='user.full_name', read_only=True)
    department_name = serializers.CharField(source='department.name', read_only=True)
    role_name = serializers.CharField(source='role.name', read_only=True)

    class Meta:
        model = OrganizationMember
        fields = (
            'id',
            'user',
            'email',
            'full_name',
            'department',
            'department_name',
            'role',
            'role_name',
            'status',
            'joined_at',
        )
        read_only_fields = ('id', 'joined_at')
