
from django.conf import settings
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import (
    StaffLoginSerializer,
    VendorLoginSerializer,
    UserProfileSerializer,
)

from rest_framework.response import Response
from rest_framework.views import APIView
from .permissions import IsStaffAccount, IsVendorAccount


class StaffLoginView(TokenObtainPairView):
    """
    Staff Login API
    """
    serializer_class = StaffLoginSerializer

    def post(self, request, *args, **kwargs):
        return login_with_refresh_cookie(self, request, *args, **kwargs)


class VendorLoginView(TokenObtainPairView):
    """
    Vendor Login API
    """
    serializer_class = VendorLoginSerializer

    def post(self, request, *args, **kwargs):
        return login_with_refresh_cookie(self, request, *args, **kwargs)


def set_refresh_cookie(response, refresh_token):
    lifetime = settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"]
    response.set_cookie(
        settings.JWT_REFRESH_COOKIE_NAME,
        str(refresh_token),
        max_age=int(lifetime.total_seconds()),
        httponly=True,
        secure=settings.JWT_REFRESH_COOKIE_SECURE,
        samesite=settings.JWT_REFRESH_COOKIE_SAMESITE,
        path=settings.JWT_REFRESH_COOKIE_PATH,
    )


def clear_refresh_cookie(response):
    response.delete_cookie(
        settings.JWT_REFRESH_COOKIE_NAME,
        path=settings.JWT_REFRESH_COOKIE_PATH,
        samesite=settings.JWT_REFRESH_COOKIE_SAMESITE,
    )


def login_with_refresh_cookie(view, request, *args, **kwargs):
    serializer = view.get_serializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    response = Response(
        {"access": data["access"], "user": data["user"]},
        status=status.HTTP_200_OK,
    )
    set_refresh_cookie(response, data["refresh"])
    return response


class CookieTokenRefreshView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        refresh = request.COOKIES.get(settings.JWT_REFRESH_COOKIE_NAME)
        if not refresh:
            return Response({"detail": "Refresh cookie is missing."}, status=status.HTTP_401_UNAUTHORIZED)
        serializer = TokenRefreshSerializer(data={"refresh": refresh})
        try:
            serializer.is_valid(raise_exception=True)
        except Exception:
            response = Response({"detail": "Refresh token is invalid or expired."}, status=status.HTTP_401_UNAUTHORIZED)
            clear_refresh_cookie(response)
            return response
        data = dict(serializer.validated_data)
        rotated_refresh = data.pop("refresh", None)
        response = Response(data, status=status.HTTP_200_OK)
        if rotated_refresh:
            set_refresh_cookie(response, rotated_refresh)
        return response


class CurrentUserView(APIView):
    """
    Returns the currently authenticated user.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserProfileSerializer(request.user)

        return Response(
            {
                "success": True,
                "user": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class LogoutView(APIView):
    """
    Revokes the authenticated user's refresh token.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_value = request.COOKIES.get(settings.JWT_REFRESH_COOKIE_NAME)

        if not refresh_value:
            return Response(
                {"detail": "Refresh token is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            refresh_token = RefreshToken(refresh_value)

            # Prevent one user from revoking another user's token.
            token_user_id = str(refresh_token.get("user_id"))

            if token_user_id != str(request.user.pk):
                return Response(
                    {"detail": "Invalid refresh token owner."},
                    status=status.HTTP_403_FORBIDDEN,
                )

            refresh_token.blacklist()

        except TokenError:
            return Response(
                {"detail": "Invalid or expired refresh token."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        response = Response(
            {"detail": "Logout successful."},
            status=status.HTTP_205_RESET_CONTENT,
        )
        clear_refresh_cookie(response)
        return response


class StaffAccessTestView(APIView):
    permission_classes = [IsStaffAccount]

    def get(self, request):
        return Response({
            "success": True,
            "message": "Staff access granted."
        })


class VendorAccessTestView(APIView):
    permission_classes = [IsVendorAccount]

    def get(self, request):
        return Response({
            "success": True,
            "message": "Vendor access granted."
        })