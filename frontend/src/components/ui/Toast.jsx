import { createPortal } from "react-dom";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import cn from "../../utils/cn";

const VARIANTS = {
  success: { icon: CheckCircle2, accent: "text-success", ring: "border-success/25" },
  error: { icon: XCircle, accent: "text-error", ring: "border-error/25" },
  warning: { icon: AlertTriangle, accent: "text-warning", ring: "border-warning/25" },
  info: { icon: Info, accent: "text-coral-600", ring: "border-coral-200" },
};

export function Toast({ title, description, variant = "info", onDismiss }) {
  const { icon: Icon, accent, ring } = VARIANTS[variant] ?? VARIANTS.info;

  return (
    <div
      role="status"
      className={cn(
        "pointer-events-auto flex w-full items-start gap-3 rounded-2xl border bg-card p-4 shadow-lifted animate-slide-in-right",
        ring,
      )}
    >
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", accent)} />
      <div className="min-w-0 flex-1">
        {title && <p className="text-sm font-semibold text-ink">{title}</p>}
        {description && <p className="mt-0.5 text-sm text-ink-muted">{description}</p>}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="rounded-lg p-1 text-ink-subtle transition-colors hover:bg-coral-100 hover:text-ink"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

/** Rendered once by ToastProvider. */
export default function ToastViewport({ toasts = [], onDismiss }) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col gap-3 sm:inset-x-auto sm:right-6 sm:top-6 sm:w-96">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onDismiss={() => onDismiss(toast.id)} />
      ))}
    </div>,
    document.body,
  );
}
