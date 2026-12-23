from django.urls import path

from .views import (
    VendorApplicationCreateView,
    VendorApplicationAddressCreateView,
    VendorApplicationContactCreateView,
)


urlpatterns = [
    # Vendor Registration
    path(
        "applications/",
        VendorApplicationCreateView.as_view(),
        name="vendor-application-create"
    ),

    # Add Vendor Address
    path(
        "applications/<int:application_id>/addresses/",
        VendorApplicationAddressCreateView.as_view(),
        name="vendor-application-address-create"
    ),

    # Add Vendor Contact
    path(
        "applications/<int:application_id>/contacts/",
        VendorApplicationContactCreateView.as_view(),
        name="vendor-application-contact-create"
    ),
]