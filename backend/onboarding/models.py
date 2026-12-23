import uuid

from django.conf import settings
from django.db import models


def generate_application_number():
    return f"VAPP-{uuid.uuid4().hex[:12].upper()}"


class VendorApplication(models.Model):

    class EntityType(models.TextChoices):
        PRIVATE_LIMITED = "PRIVATE_LIMITED", "Private Limited"
        PUBLIC_LIMITED = "PUBLIC_LIMITED", "Public Limited"
        LLP = "LLP", "LLP"
        PARTNERSHIP = "PARTNERSHIP", "Partnership"
        PROPRIETORSHIP = "PROPRIETORSHIP", "Proprietorship"
        OTHER = "OTHER", "Other"

    class Status(models.TextChoices):
        DRAFT = "DRAFT", "Draft"
        SUBMITTED = "SUBMITTED", "Submitted"
        UNDER_REVIEW = "UNDER_REVIEW", "Under Review"
        RETURNED = "RETURNED", "Returned for Correction"
        APPROVED = "APPROVED", "Approved"
        REJECTED = "REJECTED", "Rejected"

    application_id = models.BigAutoField(
        primary_key=True,
        db_column="applicationId"
    )

    application_number = models.CharField(
        max_length=24,
        unique=True,
        default=generate_application_number,
        db_column="applicationNumber"
    )

    applicant = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="vendor_applications",
        db_column="applicantId",
        null=True,
        blank=True
    )

    legal_name = models.CharField(max_length=255, db_column="legalName")
    trade_name = models.CharField(
        max_length=255, blank=True, db_column="tradeName"
    )
    entity_type = models.CharField(
        max_length=30,
        choices=EntityType.choices,
        db_column="entityType"
    )

    company_registration_number = models.CharField(
        max_length=50, blank=True, db_column="companyRegistrationNumber"
    )
    pan_number = models.CharField(
        max_length=10, blank=True, db_column="panNumber"
    )
    gstin = models.CharField(max_length=15, blank=True, db_column="gstin")
    msme_number = models.CharField(
        max_length=30, blank=True, db_column="msmeNumber"
    )

    website = models.URLField(blank=True, db_column="website")
    incorporation_date = models.DateField(
        null=True, blank=True, db_column="incorporationDate"
    )
    business_description = models.TextField(
        blank=True, db_column="businessDescription"
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT,
        db_column="status"
    )

    assigned_reviewer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="assigned_vendor_applications",
        null=True,
        blank=True,
        db_column="assignedReviewerId"
    )

    review_notes = models.TextField(blank=True, db_column="reviewNotes")
    rejection_reason = models.TextField(
        blank=True, db_column="rejectionReason"
    )

    submitted_at = models.DateTimeField(
        null=True, blank=True, db_column="submittedAt"
    )
    reviewed_at = models.DateTimeField(
        null=True, blank=True, db_column="reviewedAt"
    )

    created_at = models.DateTimeField(
        auto_now_add=True, db_column="createdAt"
    )
    updated_at = models.DateTimeField(
        auto_now=True, db_column="updatedAt"
    )

    class Meta:
        db_table = "VendorApplication"
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["status"], name="vendor_app_status_idx"),
            models.Index(
                fields=["application_number"],
                name="vendor_app_number_idx"
            ),
        ]

    def __str__(self):
        return f"{self.application_number} - {self.legal_name}"


class VendorApplicationAddress(models.Model):

    class AddressType(models.TextChoices):
        REGISTERED = "REGISTERED", "Registered Office"
        CORPORATE = "CORPORATE", "Corporate Office"
        BILLING = "BILLING", "Billing Address"
        OTHER = "OTHER", "Other"

    address_id = models.BigAutoField(
        primary_key=True, db_column="addressId"
    )

    application = models.ForeignKey(
        VendorApplication,
        on_delete=models.CASCADE,
        related_name="addresses",
        db_column="applicationId"
    )

    address_type = models.CharField(
        max_length=20,
        choices=AddressType.choices,
        db_column="addressType"
    )
    address_line_1 = models.CharField(
        max_length=255, db_column="addressLine1"
    )
    address_line_2 = models.CharField(
        max_length=255, blank=True, db_column="addressLine2"
    )
    city = models.CharField(max_length=100, db_column="city")
    state = models.CharField(max_length=100, db_column="state")
    postal_code = models.CharField(max_length=12, db_column="postalCode")
    country = models.CharField(
        max_length=100, default="India", db_column="country"
    )
    is_primary = models.BooleanField(
        default=False, db_column="isPrimary"
    )

    created_at = models.DateTimeField(
        auto_now_add=True, db_column="createdAt"
    )

    class Meta:
        db_table = "VendorApplicationAddress"

    def __str__(self):
        return f"{self.address_type} - {self.city}"


class VendorApplicationContact(models.Model):

    class ContactType(models.TextChoices):
        PRIMARY = "PRIMARY", "Primary Contact"
        FINANCE = "FINANCE", "Finance Contact"
        TECHNICAL = "TECHNICAL", "Technical Contact"
        OTHER = "OTHER", "Other"

    contact_id = models.BigAutoField(
        primary_key=True, db_column="contactId"
    )

    application = models.ForeignKey(
        VendorApplication,
        on_delete=models.CASCADE,
        related_name="contacts",
        db_column="applicationId"
    )

    contact_type = models.CharField(
        max_length=20,
        choices=ContactType.choices,
        db_column="contactType"
    )
    full_name = models.CharField(max_length=150, db_column="fullName")
    designation = models.CharField(
        max_length=100, blank=True, db_column="designation"
    )
    email = models.EmailField(max_length=254, db_column="email")
    phone_number = models.CharField(
        max_length=20, db_column="phoneNumber"
    )

    is_primary = models.BooleanField(
        default=False, db_column="isPrimary"
    )

    created_at = models.DateTimeField(
        auto_now_add=True, db_column="createdAt"
    )

    class Meta:
        db_table = "VendorApplicationContact"

    def __str__(self):
        return f"{self.full_name} - {self.contact_type}"


class VendorApplicationDocument(models.Model):

    class DocumentType(models.TextChoices):
        PAN = "PAN", "PAN"
        GST = "GST", "GST Registration"
        MSME = "MSME", "MSME Certificate"
        COMPANY_REGISTRATION = (
            "COMPANY_REGISTRATION", "Company Registration"
        )
        BANK_PROOF = "BANK_PROOF", "Bank Proof"
        OTHER = "OTHER", "Other"

    class VerificationStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        VERIFIED = "VERIFIED", "Verified"
        REJECTED = "REJECTED", "Rejected"

    document_id = models.BigAutoField(
        primary_key=True, db_column="documentId"
    )

    application = models.ForeignKey(
        VendorApplication,
        on_delete=models.CASCADE,
        related_name="documents",
        db_column="applicationId"
    )

    document_type = models.CharField(
        max_length=30,
        choices=DocumentType.choices,
        db_column="documentType"
    )
    document_name = models.CharField(
        max_length=255, db_column="documentName"
    )
    document_number = models.CharField(
        max_length=100, blank=True, db_column="documentNumber"
    )
    file = models.FileField(
        upload_to="vendor-applications/documents/",
        db_column="file"
    )

    expiry_date = models.DateField(
        null=True, blank=True, db_column="expiryDate"
    )
    verification_status = models.CharField(
        max_length=15,
        choices=VerificationStatus.choices,
        default=VerificationStatus.PENDING,
        db_column="verificationStatus"
    )

    verified_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="verified_vendor_documents",
        null=True,
        blank=True,
        db_column="verifiedById"
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True, db_column="uploadedAt"
    )

    class Meta:
        db_table = "VendorApplicationDocument"

    def __str__(self):
        return f"{self.document_name} - {self.verification_status}"


class VendorMaster(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"
        BLOCKED = "BLOCKED", "Blocked"

    vendor_id = models.BigAutoField(
        primary_key=True, db_column="vendorId"
    )

    source_application = models.OneToOneField(
        VendorApplication,
        on_delete=models.PROTECT,
        related_name="vendor_master",
        db_column="sourceApplicationId"
    )

    vendor_code = models.CharField(
        max_length=30, unique=True, db_column="vendorCode"
    )
    vendor_name = models.CharField(
        max_length=255, db_column="vendorName"
    )

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.ACTIVE,
        db_column="status"
    )

    approved_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="approved_vendor_records",
        db_column="approvedById"
    )

    approved_at = models.DateTimeField(db_column="approvedAt")
    created_at = models.DateTimeField(
        auto_now_add=True, db_column="createdAt"
    )
    updated_at = models.DateTimeField(
        auto_now=True, db_column="updatedAt"
    )

    class Meta:
        db_table = "VendorMaster"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.vendor_code} - {self.vendor_name}"