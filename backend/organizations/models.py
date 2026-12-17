from django.conf import settings
from django.db import models

from platform_admin.models import Organization


class Department(models.Model):
    """Department within an organization."""

    organization = models.ForeignKey(
        Organization,
        on_delete=models.CASCADE,
        related_name='departments',
        db_index=True,
    )
    name = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'departments'
        unique_together = ('organization', 'name')

    def __str__(self):
        return f'{self.organization.name} - {self.name}'


class Role(models.Model):
    """System or organization-customizable role with permission keys."""

    organization = models.ForeignKey(
        Organization,
        on_delete=models.CASCADE,
        related_name='roles',
        null=True,
        blank=True,
        db_index=True,
    )
    name = models.CharField(max_length=100)
    permissions_json = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'roles'

    def __str__(self):
        return self.name


class OrganizationMember(models.Model):
    """Links a User to an Organization with a Role and optional Department."""

    class Status(models.TextChoices):
        INVITED = 'invited', 'Invited'
        ACTIVE = 'active', 'Active'
        DEACTIVATED = 'deactivated', 'Deactivated'

    organization = models.ForeignKey(
        Organization,
        on_delete=models.CASCADE,
        related_name='members',
        db_index=True,
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='organization_memberships',
    )
    department = models.ForeignKey(
        Department,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='members',
    )
    role = models.ForeignKey(
        Role,
        on_delete=models.RESTRICT,
        related_name='members',
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.INVITED,
        db_index=True,
    )
    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'organization_members'
        unique_together = ('organization', 'user')

    def __str__(self):
        return f'{self.user.email} @ {self.organization.name}'
