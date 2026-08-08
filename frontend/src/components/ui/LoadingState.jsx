import { Loader2 } from "lucide-react";
import cn from "../../utils/cn";

export default function LoadingState({
  label = "Loading…",
  fullscreen = false,
  className,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-ink-muted",
        fullscreen ? "min-h-[60vh]" : "py-14",
        className,
      )}
    >
      <Loader2 className="h-7 w-7 animate-spin text-coral-500" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
