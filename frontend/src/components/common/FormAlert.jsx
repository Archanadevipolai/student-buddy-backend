import { AlertCircle, CheckCircle2 } from "lucide-react";
import cn from "../../utils/cn";

const VARIANTS = {
  error: { icon: AlertCircle, wrap: "border-error/25 bg-error-soft text-error" },
  success: { icon: CheckCircle2, wrap: "border-success/25 bg-success-soft text-success" },
};

/** Inline banner for whole-form API errors and confirmations. */
export default function FormAlert({ variant = "error", children, className }) {
  if (!children) return null;
  const { icon: Icon, wrap } = VARIANTS[variant] ?? VARIANTS.error;

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2.5 rounded-xl border p-3.5 text-sm font-medium", wrap, className)}
    >
      <Icon className="mt-px h-[18px] w-[18px] shrink-0" />
      <span className="min-w-0">{children}</span>
    </div>
  );
}
