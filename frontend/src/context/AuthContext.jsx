import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./contexts";
import { STORAGE_KEYS } from "../utils/constants";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";

/**
 * Session container for the app shell.
 * Phase 0 only persists/clears credentials — the actual login and profile
 * requests are wired to the existing Express backend in a later phase.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user));
  const [token, setToken] = useState(() => readStorage(STORAGE_KEYS.token));

  const setSession = useCallback((nextUser, nextToken) => {
    setUser(nextUser ?? null);
    setToken(nextToken ?? null);
    if (nextUser) writeStorage(STORAGE_KEYS.user, nextUser);
    if (nextToken) writeStorage(STORAGE_KEYS.token, nextToken);
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    setToken(null);
    removeStorage(STORAGE_KEYS.user);
    removeStorage(STORAGE_KEYS.token);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      setSession,
      clearSession,
    }),
    [user, token, setSession, clearSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
