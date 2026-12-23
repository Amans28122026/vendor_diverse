const API_BASE_URL = "/api";

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.detail || data.email?.[0] || data.password?.[0] || "Authentication request failed.";
    throw new Error(message);
  }
  return data;
}

export async function loginUser(accountType, credentials) {
  const role = accountType.toLowerCase();
  const response = await fetch(`${API_BASE_URL}/auth/${role}/login/`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(credentials),
  });
  return parseResponse(response);
}

export async function refreshAccessToken() {
  const response = await fetch(`${API_BASE_URL}/auth/token/refresh/`, {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  return (await parseResponse(response)).access;
}

export async function getCurrentUser(accessToken) {
  const response = await fetch(`${API_BASE_URL}/auth/me/`, {
    credentials: "include",
    headers: { Accept: "application/json", Authorization: `Bearer ${accessToken}` },
  });
  return parseResponse(response);
}

export async function logoutUser(accessToken) {
  const response = await fetch(`${API_BASE_URL}/auth/logout/`, {
    method: "POST",
    credentials: "include",
    headers: { Accept: "application/json", Authorization: `Bearer ${accessToken}` },
  });
  if (response.status !== 205 && !response.ok) return parseResponse(response);
  return true;
}
