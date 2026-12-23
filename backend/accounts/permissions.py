from rest_framework.permissions import BasePermission


class IsStaffAccount(BasePermission):
    message = "Only Staff users can access this resource."

    def has_permission(self, request, view):
        user = request.user

        return bool(
            user
            and user.is_authenticated
            and user.account_type == "STAFF"
        )


class IsVendorAccount(BasePermission):
    message = "Only Vendor users can access this resource."

    def has_permission(self, request, view):
        user = request.user

        return bool(
            user
            and user.is_authenticated
            and user.account_type == "VENDOR"
        )