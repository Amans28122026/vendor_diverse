
from django.contrib.auth.models import (
    AbstractBaseUser,
    BaseUserManager,
    PermissionsMixin,
)
from django.db import models


class UserAccountManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Email address is required.")

        email = self.normalize_email(email)

        user = self.model(
            email=email,
            **extra_fields
        )

        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("account_type", "STAFF")
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")

        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self.create_user(
            email,
            password,
            **extra_fields
        )


class UserAccount(AbstractBaseUser, PermissionsMixin):

    class AccountType(models.TextChoices):
        STAFF = "STAFF", "Staff"
        VENDOR = "VENDOR", "Vendor"

    # Primary Key
    id = models.BigAutoField(
        primary_key=True,
        db_column="userId"
    )

    # Basic Information
    email = models.EmailField(
        max_length=254,
        unique=True,
        db_column="emailAddress"
    )

    first_name = models.CharField(
        max_length=100,
        db_column="firstName"
    )

    last_name = models.CharField(
        max_length=100,
        db_column="lastName"
    )

    phone_number = models.CharField(
        max_length=20,
        blank=True,
        null=True,
        db_column="phoneNumber"
    )

    # Account Classification
    account_type = models.CharField(
        max_length=20,
        choices=AccountType.choices,
        default=AccountType.VENDOR,
        db_column="accountType"
    )

    # Authentication Fields
    password = models.CharField(
        max_length=128,
        db_column="passwordHash"
    )

    last_login = models.DateTimeField(
        blank=True,
        null=True,
        db_column="lastLogin"
    )

    # Account Status
    is_active = models.BooleanField(
        default=True,
        db_column="isActive"
    )

    is_staff = models.BooleanField(
        default=False,
        db_column="isStaff"
    )

    is_superuser = models.BooleanField(
        default=False,
        db_column="isSuperuser"
    )

    # Timestamps
    created_at = models.DateTimeField(
        auto_now_add=True,
        db_column="createdAt"
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        db_column="updatedAt"
    )

    objects = UserAccountManager()

    USERNAME_FIELD = "email"

    REQUIRED_FIELDS = ["first_name", "last_name"]

    class Meta:
        db_table = "UserAccount"
        verbose_name = "User Account"
        verbose_name_plural = "User Accounts"

    def __str__(self):
        return self.email
