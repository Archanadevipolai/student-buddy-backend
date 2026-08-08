import cn from "../../utils/cn";
import { APP_NAME } from "../../utils/constants";

const MARK_SIZES = {
  sm: "h-8 w-8 text-[13px]",
  md: "h-10 w-10 text-[15px]",
  lg: "h-12 w-12 text-lg",
};

/**
 * Text-based brand mark: a coral tile holding `{ }` — the "buddy" braces —
 * paired with the wordmark. No stock imagery.
 */
export function LogoMark({ size = "md", className }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-2xl bg-coral-500 font-mono font-bold text-white shadow-glow",
        MARK_SIZES[size],
        className,
      )}
    >
      {"{ }"}
    </span>
  );
}

export default function Logo({ size = "md", showWordmark = true, showTagline = false, className }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark size={size} />
      {showWordmark && (
        <span className="min-w-0">
          <span className="block truncate text-[17px] font-extrabold leading-tight tracking-tight text-ink">
            Student<span className="text-coral-500">Buddy</span>
          </span>
          {showTagline && (
            <span className="block truncate text-xs text-ink-muted">
              AI-powered DSA companion
            </span>
          )}
        </span>
      )}
      <span className="sr-only">{APP_NAME}</span>
    </span>
  );
}
