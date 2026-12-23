
import json
from getpass import getpass
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

BASE_URL = "http://127.0.0.1:8000"

passed = 0
failed = 0


def api_request(method, endpoint, payload=None, token=None):
    """Send an HTTP request and return status and response."""

    url = f"{BASE_URL}{endpoint}"

    headers = {
        "Accept": "application/json",
    }

    data = None

    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")

    if token:
        headers["Authorization"] = f"Bearer {token}"

    request = Request(
        url,
        data=data,
        headers=headers,
        method=method,
    )

    try:
        with urlopen(request, timeout=15) as response:
            status = response.status
            body = response.read().decode("utf-8")

    except HTTPError as error:
        status = error.code
        body = error.read().decode("utf-8")

    except URLError as error:
        raise RuntimeError(
            f"Cannot connect to Django server: {error.reason}"
        )

    if not body:
        return status, {}

    try:
        return status, json.loads(body)
    except json.JSONDecodeError:
        return status, {"raw": body}


def check(description, condition):
    global passed, failed

    if condition:
        passed += 1
        print(f"[PASS] {description}")
    else:
        failed += 1
        print(f"[FAIL] {description}")


def test_login_flow(role, email, password):
    """Test the complete login, profile, refresh and logout flow."""

    login_endpoint = f"/api/auth/{role.lower()}/login/"

    print(f"\n{'=' * 55}")
    print(f"Testing {role} Authentication")
    print("=" * 55)

    # 1. Invalid password test
    status, _ = api_request(
        "POST",
        login_endpoint,
        {
            "email": email,
            "password": "DefinitelyWrongPassword123!",
        },
    )

    check("Invalid password is rejected", status == 401)

    # 2. Valid login
    status, login_data = api_request(
        "POST",
        login_endpoint,
        {
            "email": email,
            "password": password,
        },
    )

    if status != 200:
        check("Valid login", False)
        print("Login response:", login_data)
        return False

    check("Valid login", True)

    access = login_data.get("access")
    refresh = login_data.get("refresh")
    user = login_data.get("user", {})

    check("Access token returned", bool(access))
    check("Refresh token returned", bool(refresh))
    check(
        "Correct account type returned",
        user.get("account_type") == role.upper(),
    )

    if not access or not refresh:
        return False

    # 3. Current user
    status, profile = api_request(
        "GET",
        "/api/auth/me/",
        token=access,
    )

    check("Current user API", status == 200)
    check(
        "Profile email matches",
        profile.get("user", {}).get("email", "").lower()
        == email.lower(),
    )

    # 4. Token refresh
    status, refresh_data = api_request(
        "POST",
        "/api/auth/token/refresh/",
        {"refresh": refresh},
    )

    check("Token refresh", status == 200)

    new_access = refresh_data.get("access")
    new_refresh = refresh_data.get("refresh", refresh)

    check("New access token returned", bool(new_access))

    if not new_access:
        return False

    # 5. Logout using the latest refresh token
    status, _ = api_request(
        "POST",
        "/api/auth/logout/",
        {"refresh": new_refresh},
        token=new_access,
    )

    check("Logout succeeds", status == 205)

    # 6. Revoked refresh token must not work again
    status, _ = api_request(
        "POST",
        "/api/auth/token/refresh/",
        {"refresh": new_refresh},
    )

    check(
        "Revoked refresh token is rejected",
        status in (400, 401),
    )

    return True


def main():
    print("\nVENDOR PORTAL - AUTHENTICATION API TEST")
    print("=" * 55)

    print(f"API Server: {BASE_URL}")

    vendor_email = input("\nVendor Email: ").strip()
    vendor_password = getpass("Vendor Password: ")

    test_login_flow(
        "VENDOR",
        vendor_email,
        vendor_password,
    )

    # 7. Vendor credentials must not work on Staff Login
    status, _ = api_request(
        "POST",
        "/api/auth/staff/login/",
        {
            "email": vendor_email,
            "password": vendor_password,
        },
    )

    check(
        "Vendor cannot access Staff Login",
        status == 401,
    )

    # 8. Unauthenticated access
    status, _ = api_request(
        "GET",
        "/api/auth/me/",
    )

    check(
        "Unauthenticated profile access rejected",
        status == 401,
    )

    # Optional Staff testing
    test_staff = input(
        "\nDo you want to test Staff Login too? (y/n): "
    ).strip().lower()

    if test_staff == "y":
        staff_email = input("Staff Email: ").strip()
        staff_password = getpass("Staff Password: ")

        test_login_flow(
            "STAFF",
            staff_email,
            staff_password,
        )

        status, _ = api_request(
            "POST",
            "/api/auth/vendor/login/",
            {
                "email": staff_email,
                "password": staff_password,
            },
        )

        check(
            "Staff cannot access Vendor Login",
            status == 401,
        )

    # Final report
    print("\n" + "=" * 55)
    print("AUTHENTICATION TEST SUMMARY")
    print("=" * 55)

    print(f"Total Passed : {passed}")
    print(f"Total Failed : {failed}")

    if failed == 0:
        print("\nALL TESTS PASSED!")
    else:
        print("\nSOME TESTS FAILED. Check the API responses.")


if __name__ == "__main__":
    try:
        main()
    except RuntimeError as error:
        print(f"\nERROR: {error}")
