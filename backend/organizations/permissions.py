from rest_framework.permissions import BasePermission

from organizations.models import OrganizationMember


def get_active_membership(user):
    """Return the user's first active OrganizationMember record, or None."""
    if not user or not user.is_authenticated:
        return None
    return (
        OrganizationMember.objects.select_related('organization', 'role')
        .filter(user=user, status=OrganizationMember.Status.ACTIVE)
        .first()
    )


class IsPlatformAdmin(BasePermission):
    """Allow access only to Platform Super Admins."""

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.is_platform_admin
        )


class IsOrgOwner(BasePermission):
    """Allow access only to the Organization Owner."""

    def has_permission(self, request, view):
        membership = get_active_membership(request.user)
        if not membership:
            return False
        request.organization = membership.organization
        return membership.organization.owner_id == request.user.id


class IsOrgOwnerOrAdmin(BasePermission):
    """Allow access to Organization Owner or Organization Admin."""

    def has_permission(self, request, view):
        membership = get_active_membership(request.user)
        if not membership:
            return False
        request.organization = membership.organization
        if membership.organization.owner_id == request.user.id:
            return True
        return membership.role.name.lower() in ('organization owner', 'organization admin')
