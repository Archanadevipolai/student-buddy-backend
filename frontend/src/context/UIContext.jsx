import { useCallback, useEffect, useMemo, useState } from "react";
import { UIContext } from "./contexts";
import { readStorage, writeStorage } from "../utils/storage";

const COLLAPSED_KEY = "sb.sidebarCollapsed";

/** Shell-level UI state: sidebar collapse (tablet/desktop) and mobile drawer. */
export function UIProvider({ children }) {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(() =>
    readStorage(COLLAPSED_KEY, false),
  );
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    writeStorage(COLLAPSED_KEY, isSidebarCollapsed);
  }, [isSidebarCollapsed]);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((value) => !value), []);
  const openMobileNav = useCallback(() => setMobileNavOpen(true), []);
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  const value = useMemo(
    () => ({
      isSidebarCollapsed,
      toggleSidebar,
      setSidebarCollapsed,
      isMobileNavOpen,
      openMobileNav,
      closeMobileNav,
    }),
    [isSidebarCollapsed, toggleSidebar, isMobileNavOpen, openMobileNav, closeMobileNav],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export default UIProvider;
