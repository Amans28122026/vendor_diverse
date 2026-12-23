"""Create or update a Vendor Portal staff/vendor account interactively.

Run from the backend directory with:
    python scripts/create_user.py
"""

import os
import sys
from getpass import getpass
from pathlib import Path


BACKEND_DIR = Path(__file__).resolve().parents[1]
PROJECT_DIR = BACKEND_DIR.parent
sys.path.insert(0, str(BACKEND_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

import django  # noqa: E402

django.setup()

from django.contrib.auth import get_user_model  # noqa: E402


User = get_user_model()


def prompt_required(label):
    while True:
        value = input(f"{label}: ").strip()
        if value:
            return value
        print(f"{label} is required.")


def prompt_password():
    while True:
        password = getpass("Password (minimum 12 characters): ")
        confirmation = getpass("Confirm password: ")
        if password != confirmation:
            print("Passwords do not match. Try again.")
        elif len(password) < 12:
            print("Password must be at least 12 characters.")
        else:
            return password


def main():
    print("Create Vendor Portal user")
    print("1. Staff")
    print("2. Vendor")
    choice = prompt_required("Account type (1/2)")
    account_types = {"1": User.AccountType.STAFF, "2": User.AccountType.VENDOR}
    if choice not in account_types:
        print("Choose 1 for Staff or 2 for Vendor.")
        return 1

    email = prompt_required("Email address").lower()
    first_name = prompt_required("First name")
    last_name = prompt_required("Last name")
    phone_number = input("Phone number (optional): ").strip() or None
    account_type = account_types[choice]

    existing_user = User.objects.filter(email__iexact=email).first()
    if existing_user:
        print(f"An account for {existing_user.email} already exists.")
        if input("Update its details and reset its password? (y/n): ").strip().lower() != "y":
            print("No changes made.")
            return 0
        user = existing_user
        user.first_name = first_name
        user.last_name = last_name
        user.phone_number = phone_number
        user.account_type = account_type
        user.is_active = True
    else:
        user = User(
            email=email,
            first_name=first_name,
            last_name=last_name,
            phone_number=phone_number,
            account_type=account_type,
            is_active=True,
        )

    user.set_password(prompt_password())
    user.save()
    print(f"Saved {user.account_type} account: {user.email}")
    print("The password was stored using Django's password hasher.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
