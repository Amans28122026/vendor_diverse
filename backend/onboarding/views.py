from django.shortcuts import get_object_or_404

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsVendorAccount

from .models import VendorApplication
from .serializers import (
    VendorApplicationSerializer,
    VendorApplicationAddressSerializer,
    VendorApplicationContactSerializer,
)


class VendorApplicationCreateView(generics.CreateAPIView):

    queryset = VendorApplication.objects.all()
    serializer_class = VendorApplicationSerializer

    permission_classes = [
        IsAuthenticated,
        IsVendorAccount,
    ]

    def perform_create(self, serializer):
        serializer.save(applicant=self.request.user)


class VendorApplicationAddressCreateView(generics.CreateAPIView):

    serializer_class = VendorApplicationAddressSerializer

    permission_classes = [
        IsAuthenticated,
        IsVendorAccount,
    ]

    def perform_create(self, serializer):

        application = get_object_or_404(
            VendorApplication,
            application_id=self.kwargs["application_id"],
            applicant=self.request.user,
            status=VendorApplication.Status.DRAFT,
        )

        serializer.save(application=application)


class VendorApplicationContactCreateView(generics.CreateAPIView):

    serializer_class = VendorApplicationContactSerializer

    permission_classes = [
        IsAuthenticated,
        IsVendorAccount,
    ]

    def perform_create(self, serializer):

        application = get_object_or_404(
            VendorApplication,
            application_id=self.kwargs["application_id"],
            applicant=self.request.user,
            status=VendorApplication.Status.DRAFT,
        )

        serializer.save(application=application)