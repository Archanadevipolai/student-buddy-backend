import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./contexts";
import { setUnauthorizedHandler } from "../api/axiosClient";
import * as authService from "../services/authService";
import * as userService from "../services/userService";
import { STORAGE_KEYS } from "../utils/constants";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";

/**
 * Session state backed by the existing /api/auth and /api/user endpoints.
 *
 * `isLoading` covers the initial bootstrap: when a token is already in
 * localStorage we re-fetch the profile so a stale or revoked token signs the
 * user out before any protected screen renders.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user));
  const [token, setToken] = useState(() => readStorage(STORAGE_KEYS.token));
  const [isLoading, setIsLoading] = useState(() => Boolean(readStorage(STORAGE_KEYS.token)));

  const clearSession = useCallback(() => {
    setUser(null);
    setToken(null);
    removeStorage(STORAGE_KEYS.user);
    removeStorage(STORAGE_KEYS.token);
  }, []);

  const setSession = useCallback((nextUser, nextToken) => {
    setUser(nextUser ?? null);
    setToken(nextToken ?? null);
    if (nextUser) writeStorage(STORAGE_KEYS.user, nextUser);
    if (nextToken) writeStorage(STORAGE_KEYS.token, nextToken);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(clearSession);
    return () => setUnauthorizedHandler(null);
  }, [clearSession]);

  useEffect(() => {
    let cancelled = false;

    if (!readStorage(STORAGE_KEYS.token)) {
      setIsLoading(false);
      return undefined;
    }

    userService
      .getProfile()
      .then((data) => {
        if (cancelled || !data?.user) return;
        setUser(data.user);
        writeStorage(STORAGE_KEYS.user, data.user);
      })
      .catch(() => {
        // A 401 is already handled by the axios interceptor; anything else
        // (server down) keeps the cached user so the shell still renders.
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // Runs once on mount: later token changes come from login/logout below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(
    async (credentials) => {
      const data = await authService.login(credentials);
      setSession(data.user, data.token);
      return data;
    },
    [setSession],
  );

  /** The backend does not return a token on register; the user signs in after. */
  const register = useCallback((payload) => authService.register(payload), []);

  const logout = useCallback(() => clearSession(), [clearSession]);

  const refreshProfile = useCallback(async () => {
    const data = await userService.getProfile();
    if (data?.user) {
      setUser(data.user);
      writeStorage(STORAGE_KEYS.user, data.user);
    }
    return data?.user ?? null;
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isLoading,
      login,
      register,
      logout,
      setSession,
      clearSession,
      refreshProfile,
    }),
    [user, token, isLoading, login, register, logout, setSession, clearSession, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
