import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import cn from "../../utils/cn";

/**
 * Native select styled to match the design system.
 * `options` accepts strings or { label, value, disabled } objects.
 */
const Select = forwardRef(function Select(
  {
    label,
    hint,
    error,
    options = [],
    placeholder,
    className,
    containerClassName,
    id,
    children,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const fieldId = id || generatedId;

  return (
    <div className={cn("w-full", containerClassName)}>
      {label && (
        <label htmlFor={fieldId} className="mb-1.5 block text-sm font-semibold text-ink">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          className={cn(
            "h-11 w-full appearance-none rounded-xl border bg-surface px-4 pr-10 text-sm text-ink",
            "transition-colors duration-200 ease-soft hover:border-line-strong",
            "focus:border-coral-400 focus:outline-none focus:ring-2 focus:ring-coral-500/25",
            "disabled:cursor-not-allowed disabled:bg-coral-50/50",
            error ? "border-error" : "border-line",
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => {
            const value = typeof option === "string" ? option : option.value;
            const text = typeof option === "string" ? option : option.label;
            return (
              <option
                key={value}
                value={value}
                disabled={typeof option === "object" && option.disabled}
              >
                {text}
              </option>
            );
          })}
          {children}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-error">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Select;
