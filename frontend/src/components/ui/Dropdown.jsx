import { useRef } from "react";
import cn from "../../utils/cn";
import useDisclosure from "../../hooks/useDisclosure";
import useEscapeKey from "../../hooks/useEscapeKey";
import useOnClickOutside from "../../hooks/useOnClickOutside";

/**
 * Lightweight dropdown menu.
 * `trigger` may be a node or a render function receiving { isOpen, toggle }.
 */
export default function Dropdown({ trigger, align = "right", width = "w-56", className, children }) {
  const { isOpen, close, toggle } = useDisclosure(false);
  const containerRef = useRef(null);

  useOnClickOutside(containerRef, close, isOpen);
  useEscapeKey(close, isOpen);

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      <div onClick={toggle} aria-haspopup="menu" aria-expanded={isOpen}>
        {typeof trigger === "function" ? trigger({ isOpen, toggle }) : trigger}
      </div>

      {isOpen && (
        <div
          role="menu"
          onClick={close}
          className={cn(
            "absolute z-40 mt-2 animate-scale-in overflow-hidden rounded-2xl border border-line bg-card p-1.5 shadow-lifted",
            align === "right" ? "right-0" : "left-0",
            width,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({ icon, danger = false, className, children, ...props }) {
  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
        danger ? "text-error hover:bg-error-soft" : "text-ink hover:bg-coral-100",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

export function DropdownLabel({ children }) {
  return (
    <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wide text-ink-subtle">
      {children}
    </p>
  );
}

export function DropdownDivider() {
  return <div className="my-1.5 h-px bg-line" />;
}
