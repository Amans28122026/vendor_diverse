from rest_framework import serializers

from .models import (
    VendorApplication,
    VendorApplicationAddress,
    VendorApplicationContact,
)


class VendorApplicationSerializer(serializers.ModelSerializer):

    class Meta:
        model = VendorApplication

        fields = [
            "application_id",
            "application_number",
            "legal_name",
            "trade_name",
            "entity_type",
            "company_registration_number",
            "pan_number",
            "gstin",
            "msme_number",
            "website",
            "incorporation_date",
            "business_description",
            "status",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "application_id",
            "application_number",
            "status",
            "created_at",
            "updated_at",
        ]

    def validate_legal_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Legal company name is required."
            )

        return value


class VendorApplicationAddressSerializer(serializers.ModelSerializer):

    class Meta:
        model = VendorApplicationAddress

        fields = [
            "address_id",
            "address_type",
            "address_line_1",
            "address_line_2",
            "city",
            "state",
            "postal_code",
            "country",
            "is_primary",
        ]

        read_only_fields = ["address_id"]


class VendorApplicationContactSerializer(serializers.ModelSerializer):

    class Meta:
        model = VendorApplicationContact

        fields = [
            "contact_id",
            "contact_type",
            "full_name",
            "designation",
            "email",
            "phone_number",
            "is_primary",
        ]

        read_only_fields = ["contact_id"]