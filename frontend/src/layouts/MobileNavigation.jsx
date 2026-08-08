import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import cn from "../utils/cn";
import useUI from "../hooks/useUI";
import useEscapeKey from "../hooks/useEscapeKey";
import useLockBodyScroll from "../hooks/useLockBodyScroll";
import { SidebarContent } from "./Sidebar";
import { mobileNav } from "../routes/navigation";

/** Slide-out drawer (tablet & mobile) plus a bottom tab bar on phones. */
export default function MobileNavigation() {
  const { isMobileNavOpen, closeMobileNav } = useUI();
  const { pathname } = useLocation();

  useEscapeKey(closeMobileNav, isMobileNavOpen);
  useLockBodyScroll(isMobileNavOpen);

  useEffect(() => {
    closeMobileNav();
  }, [pathname, closeMobileNav]);

  return (
    <>
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            aria-hidden
            onClick={closeMobileNav}
            className="absolute inset-0 animate-fade-in bg-ink/30 backdrop-blur-[2px]"
          />
          <div className="relative h-full w-[17rem] max-w-[85vw] animate-slide-in-left border-r border-line bg-surface shadow-lifted">
            <button
              type="button"
              onClick={closeMobileNav}
              aria-label="Close navigation"
              className="absolute right-3 top-5 rounded-xl p-2 text-ink-muted transition-colors hover:bg-coral-100 hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={closeMobileNav} />
          </div>
        </div>
      )}

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-5">
          {mobileNav.map(({ label, to, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition-colors",
                    isActive ? "text-coral-600" : "text-ink-muted",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "flex h-8 w-12 items-center justify-center rounded-pill transition-colors",
                        isActive && "bg-coral-100",
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="truncate">{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
