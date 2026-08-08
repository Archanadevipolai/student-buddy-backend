import cn from "../../utils/cn";

const VARIANTS = {
  neutral: "bg-coral-50 text-ink-muted border-line",
  coral: "bg-coral-100 text-coral-700 border-coral-200",
  solid: "bg-coral-500 text-white border-transparent",
  success: "bg-success-soft text-success border-success/20",
  warning: "bg-warning-soft text-warning border-warning/20",
  error: "bg-error-soft text-error border-error/20",
  info: "bg-info-soft text-info border-info/20",
};

const SIZES = {
  sm: "h-6 px-2.5 text-[11px]",
  md: "h-7 px-3 text-xs",
};

export default function Badge({
  variant = "neutral",
  size = "md",
  dot = false,
  icon,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border font-semibold",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {dot && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />}
      {icon}
      {children}
    </span>
  );
}
