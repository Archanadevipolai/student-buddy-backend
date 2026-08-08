import { forwardRef, useId } from "react";
import cn from "../../utils/cn";

const Textarea = forwardRef(function Textarea(
  { label, hint, error, rows = 5, mono = false, className, containerClassName, id, ...props },
  ref,
) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={cn("w-full", containerClassName)}>
      {label && (
        <label htmlFor={fieldId} className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "w-full resize-y rounded-xl border bg-surface px-4 py-3 text-sm text-ink transition-colors duration-200 ease-soft",
          "placeholder:text-ink-subtle hover:border-line-strong",
          "focus:border-coral-400 focus:outline-none focus:ring-2 focus:ring-coral-500/25",
          "disabled:cursor-not-allowed disabled:bg-coral-50/50",
          mono && "font-mono text-[13px] leading-relaxed",
          error ? "border-error" : "border-line",
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs font-medium text-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default Textarea;
