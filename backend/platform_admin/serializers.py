from rest_framework import serializers

from .models import AuditLog, Organization, SubscriptionPlan


class SubscriptionPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubscriptionPlan
        fields = ('id', 'name', 'max_users', 'max_projects', 'price_monthly', 'is_active', 'created_at')
        read_only_fields = ('id', 'created_at')


class OrganizationSerializer(serializers.ModelSerializer):
    owner_email = serializers.EmailField(source='owner.email', read_only=True)
    plan_name = serializers.CharField(source='plan.name', read_only=True)

    class Meta:
        model = Organization
        fields = (
            'id',
            'name',
            'slug',
            'owner',
            'owner_email',
            'plan',
            'plan_name',
            'status',
            'created_at',
            'updated_at',
        )
        read_only_fields = ('id', 'created_at', 'updated_at')


class OrganizationStatusSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=Organization.Status.choices)


class AuditLogSerializer(serializers.ModelSerializer):
    actor_email = serializers.EmailField(source='actor.email', read_only=True)

    class Meta:
        model = AuditLog
        fields = ('id', 'organization', 'actor', 'actor_email', 'action', 'target_type', 'target_id', 'metadata_json', 'created_at')
        read_only_fields = fields
