from django.conf import settings
from django.db import models

from platform_admin.models import Organization


class Project(models.Model):
    """Organization-scoped project."""

    class Status(models.TextChoices):
        PLANNED = 'planned', 'Planned'
        ACTIVE = 'active', 'Active'
        ON_HOLD = 'on_hold', 'On Hold'
        COMPLETED = 'completed', 'Completed'
        CANCELLED = 'cancelled', 'Cancelled'

    organization = models.ForeignKey(
        Organization,
        on_delete=models.CASCADE,
        related_name='projects',
        db_index=True,
    )
    project_code = models.CharField(max_length=30)
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    manager = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.RESTRICT,
        related_name='managed_projects',
    )
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PLANNED,
        db_index=True,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'projects'
        unique_together = ('organization', 'project_code')
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.project_code} - {self.name}'


class ProjectMember(models.Model):
    """Assigns a user to a project with a project-level role."""

    class ProjectRole(models.TextChoices):
        PROJECT_MANAGER = 'project_manager', 'Project Manager'
        TEAM_LEADER = 'team_leader', 'Team Leader'
        DEVELOPER = 'developer', 'Developer'
        CLIENT = 'client', 'Client'

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name='members',
        db_index=True,
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='project_memberships',
    )
    project_role = models.CharField(
        max_length=30,
        choices=ProjectRole.choices,
        default=ProjectRole.DEVELOPER,
    )
    assigned_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'project_members'
        unique_together = ('project', 'user')

    def __str__(self):
        return f'{self.user.email} ({self.project_role}) @ {self.project.project_code}'


class Milestone(models.Model):
    """Project milestone with optional client visibility."""

    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        IN_PROGRESS = 'in_progress', 'In Progress'
        COMPLETED = 'completed', 'Completed'

    organization = models.ForeignKey(
        Organization,
        on_delete=models.CASCADE,
        related_name='milestones',
        db_index=True,
    )
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name='milestones',
        db_index=True,
    )
    title = models.CharField(max_length=200)
    due_date = models.DateField(null=True, blank=True)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )
    is_published_to_client = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'milestones'
        ordering = ['due_date', 'id']

    def __str__(self):
        return f'{self.project.project_code} - {self.title}'
