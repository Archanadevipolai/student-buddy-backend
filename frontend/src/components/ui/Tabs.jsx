import { useState } from "react";
import cn from "../../utils/cn";

/**
 * Controlled or uncontrolled tab bar.
 * items: [{ value, label, icon, badge }]
 */
export default function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = "pill",
  className,
}) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const active = value ?? internal;

  function select(next) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }

  return (
    <div
      role="tablist"
      className={cn(
        "no-scrollbar flex gap-1.5 overflow-x-auto",
        variant === "pill" && "rounded-2xl border border-line bg-card p-1.5",
        variant === "underline" && "border-b border-line",
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.value === active;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => select(item.value)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-200 ease-soft",
              variant === "pill" && "rounded-xl px-4 py-2.5",
              variant === "pill" && isActive
                ? "bg-coral-500 text-white shadow-glow"
                : variant === "pill" && "text-ink-muted hover:bg-coral-100 hover:text-ink",
              variant === "underline" && "-mb-px border-b-2 px-4 py-3",
              variant === "underline" && isActive
                ? "border-coral-500 text-ink"
                : variant === "underline" && "border-transparent text-ink-muted hover:text-ink",
            )}
          >
            {item.icon}
            {item.label}
            {item.badge != null && (
              <span
                className={cn(
                  "rounded-pill px-2 py-0.5 text-[11px] font-bold",
                  isActive && variant === "pill"
                    ? "bg-white/25 text-white"
                    : "bg-coral-100 text-coral-700",
                )}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({ when, active, className, children }) {
  if (when !== active) return null;
  return (
    <div role="tabpanel" className={cn("animate-fade-in", className)}>
      {children}
    </div>
  );
}
