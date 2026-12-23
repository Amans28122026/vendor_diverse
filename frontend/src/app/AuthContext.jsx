import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getCurrentUser, loginUser, logoutUser, refreshAccessToken } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const bootstrapPromiseRef = useRef(null);

  const restoreSession = useCallback(async () => {
    try {
      const token = await refreshAccessToken();
      const profile = await getCurrentUser(token);
      if (bootstrapPromiseRef.current) {
        setAccessToken(token);
        setUser(profile.user);
      }
      return token;
    } catch {
      if (bootstrapPromiseRef.current) {
        setAccessToken(null);
        setUser(null);
      }
      return null;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    if (!bootstrapPromiseRef.current) bootstrapPromiseRef.current = restoreSession();
    bootstrapPromiseRef.current.finally(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, [restoreSession]);

  const login = useCallback(async (accountType, credentials) => {
    const data = await loginUser(accountType, credentials);
    setAccessToken(data.access);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      if (accessToken) await logoutUser(accessToken);
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }, [accessToken]);

  const authenticatedFetch = useCallback(async (url, options = {}) => {
    let token = accessToken;
    if (!token) {
      token = await refreshAccessToken();
      setAccessToken(token);
    }
    const send = (currentToken) => {
      const headers = new Headers(options.headers || {});
      headers.set("Authorization", `Bearer ${currentToken}`);
      return fetch(url, { ...options, headers, credentials: "include" });
    };
    let response = await send(token);
    if (response.status === 401) {
      token = await refreshAccessToken();
      setAccessToken(token);
      response = await send(token);
    }
    return response;
  }, [accessToken]);

  const value = useMemo(() => ({
    user, accessToken, loading, isAuthenticated: Boolean(user && accessToken),
    login, logout, authenticatedFetch,
  }), [user, accessToken, loading, login, logout, authenticatedFetch]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
