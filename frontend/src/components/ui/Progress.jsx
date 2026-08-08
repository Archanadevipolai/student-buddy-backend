import cn from "../../utils/cn";

const SIZES = { sm: "h-1.5", md: "h-2.5", lg: "h-3.5" };

const TONES = {
  coral: "bg-coral-500",
  peach: "bg-coral-400",
  success: "bg-success",
  error: "bg-error",
};

export default function Progress({
  value = 0,
  max = 100,
  size = "md",
  tone = "coral",
  label,
  showValue = false,
  className,
}) {
  const safeMax = max || 100;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-ink-muted">
          {label && <span>{label}</span>}
          {showValue && <span className="text-ink">{Math.round(percent)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={typeof label === "string" ? label : undefined}
        className={cn("w-full overflow-hidden rounded-pill bg-coral-100", SIZES[size])}
      >
        <div
          className={cn("h-full rounded-pill transition-[width] duration-500 ease-soft", TONES[tone])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
