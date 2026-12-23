
from django.contrib.auth import get_user_model

from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


UserAccount = get_user_model()


class UserProfileSerializer(serializers.ModelSerializer):
    """
    Returns safe user information.
    Password and password hash are never exposed.
    """

    class Meta:
        model = UserAccount
        fields = (
            "id",
            "email",
            "first_name",
            "last_name",
            "account_type",
        )
        read_only_fields = fields


class BaseAccountLoginSerializer(TokenObtainPairSerializer):
    """
    Common JWT login serializer for Staff and Vendor accounts.
    """

    expected_account_type = None

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Custom JWT claims
        token["email"] = user.email
        token["account_type"] = user.account_type

        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        # Verify that the account belongs to the requested portal
        if self.user.account_type != self.expected_account_type:
            raise AuthenticationFailed(
                "You are not authorised to access this portal."
            )

        data["user"] = UserProfileSerializer(self.user).data

        return data


class StaffLoginSerializer(BaseAccountLoginSerializer):
    expected_account_type = UserAccount.AccountType.STAFF


class VendorLoginSerializer(BaseAccountLoginSerializer):
    expected_account_type = UserAccount.AccountType.VENDOR
