import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import cn from "../../utils/cn";
import useEscapeKey from "../../hooks/useEscapeKey";
import useLockBodyScroll from "../../hooks/useLockBodyScroll";

const SIZES = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = "md",
  footer,
  closeOnOverlayClick = true,
  className,
  children,
}) {
  const panelRef = useRef(null);

  useEscapeKey(() => onClose?.(), isOpen);
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (isOpen) panelRef.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        aria-hidden
        onClick={closeOnOverlayClick ? onClose : undefined}
        className="absolute inset-0 animate-fade-in bg-ink/25 backdrop-blur-[2px]"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined}
        tabIndex={-1}
        className={cn(
          "relative z-10 w-full animate-scale-in rounded-t-3xl border border-line bg-card shadow-lifted sm:rounded-3xl",
          "max-h-[92vh] overflow-y-auto",
          SIZES[size],
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="min-w-0">
            {title && <h2 className="text-h3 font-bold text-ink">{title}</h2>}
            {description && <p className="mt-1 text-sm text-ink-muted">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-1 rounded-xl p-2 text-ink-muted transition-colors hover:bg-coral-100 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-5">{children}</div>

        {footer && (
          <div className="flex flex-wrap justify-end gap-3 border-t border-line px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
