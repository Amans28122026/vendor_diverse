
from django.urls import path

from .views import (
    StaffLoginView,
    VendorLoginView,
    CookieTokenRefreshView,
    CurrentUserView,
    LogoutView,
    StaffAccessTestView,
VendorAccessTestView,
)


urlpatterns = [
    # Staff Authentication
    path(
        "auth/staff/login/",
        StaffLoginView.as_view(),
        name="staff-login",
    ),

    # Vendor Authentication
    path(
        "auth/vendor/login/",
        VendorLoginView.as_view(),
        name="vendor-login",
    ),

    # Token Management
    path(
        "auth/token/refresh/",
        CookieTokenRefreshView.as_view(),
        name="token-refresh",
    ),

    # User Profile
    path(
        "auth/me/",
        CurrentUserView.as_view(),
        name="current-user",
    ),

    # Logout
    path(
        "auth/logout/",
        LogoutView.as_view(),
        name="logout",
    ),
    path("rbac/staff-test/", StaffAccessTestView.as_view(), name="staff-access-test"),
    path("rbac/vendor-test/", VendorAccessTestView.as_view(), name="vendor-access-test"),
]
