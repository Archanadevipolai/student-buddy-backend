import { NavLink } from "react-router-dom";
import { PanelLeftClose, PanelLeftOpen, Sparkles } from "lucide-react";
import cn from "../utils/cn";
import useUI from "../hooks/useUI";
import Logo, { LogoMark } from "../components/common/Logo";
import Tooltip from "../components/ui/Tooltip";
import { primaryNav, secondaryNav } from "../routes/navigation";

function NavSection({ items, collapsed, onNavigate, label }) {
  return (
    <div>
      {label && !collapsed && (
        <p className="px-3 pb-2 text-[11px] font-bold tracking-wide text-ink-subtle">{label}</p>
      )}
      <ul className="space-y-1">
        {items.map(({ label: itemLabel, to, icon: Icon }) => (
          <li key={to}>
            <Tooltip content={collapsed ? itemLabel : null} placement="right">
              <NavLink
                to={to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ease-soft",
                    collapsed && "justify-center px-0",
                    isActive
                      ? "bg-coral-500 text-white shadow-glow"
                      : "text-ink-muted hover:bg-coral-100 hover:text-ink",
                  )
                }
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                {!collapsed && <span className="truncate">{itemLabel}</span>}
              </NavLink>
            </Tooltip>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sidebar content shared by the desktop rail and the mobile drawer. */
export function SidebarContent({ collapsed = false, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex items-center px-4 py-5", collapsed && "justify-center px-0")}>
        {collapsed ? <LogoMark /> : <Logo showTagline />}
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        <NavSection items={primaryNav} collapsed={collapsed} onNavigate={onNavigate} label="Workspace" />
        <NavSection items={secondaryNav} collapsed={collapsed} onNavigate={onNavigate} label="Account" />
      </nav>

      {!collapsed && (
        <div className="m-3 rounded-2xl border border-coral-200 bg-coral-50 p-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-coral-700">
            <Sparkles className="h-4 w-4" />
            AI Mentor
          </span>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
            Hints, complexity analysis and code reviews, right where you practise.
          </p>
        </div>
      )}
    </div>
  );
}

/** Fixed sidebar for large screens; collapsible to an icon rail. */
export default function Sidebar() {
  const { isSidebarCollapsed, toggleSidebar } = useUI();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden shrink-0 border-r border-line bg-surface transition-[width] duration-300 ease-soft lg:flex lg:flex-col",
        isSidebarCollapsed ? "w-20" : "w-64",
      )}
    >
      <SidebarContent collapsed={isSidebarCollapsed} />

      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="m-3 mt-0 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line bg-card text-sm font-semibold text-ink-muted transition-colors hover:border-coral-300 hover:text-ink"
      >
        {isSidebarCollapsed ? (
          <PanelLeftOpen className="h-4 w-4" />
        ) : (
          <>
            <PanelLeftClose className="h-4 w-4" />
            Collapse
          </>
        )}
      </button>
    </aside>
  );
}
