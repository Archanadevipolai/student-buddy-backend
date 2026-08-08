import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import cn from "../../utils/cn";

const VARIANTS = {
  primary:
    "bg-coral-500 text-white shadow-glow hover:bg-coral-600 active:bg-coral-700 disabled:bg-coral-300",
  secondary:
    "bg-coral-100 text-coral-700 hover:bg-coral-200 active:bg-coral-300 disabled:text-coral-400",
  outline:
    "border border-line-strong bg-card text-ink hover:border-coral-400 hover:bg-coral-50 active:bg-coral-100",
  ghost: "text-ink-muted hover:bg-coral-50 hover:text-ink active:bg-coral-100",
  danger: "bg-error text-white hover:brightness-95 active:brightness-90",
  link: "text-coral-600 underline-offset-4 hover:underline px-0",
};

const SIZES = {
  sm: "h-9 gap-1.5 px-3 text-sm rounded-xl",
  md: "h-11 gap-2 px-5 text-sm rounded-xl",
  lg: "h-12 gap-2.5 px-6 text-base rounded-2xl",
  icon: "h-11 w-11 rounded-xl",
};

const Button = forwardRef(function Button(
  {
    as: Component = "button",
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    className,
    children,
    disabled,
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading;

  return (
    <Component
      ref={ref}
      disabled={Component === "button" ? isDisabled : undefined}
      aria-busy={loading || undefined}
      aria-disabled={isDisabled || undefined}
      className={cn(
        "inline-flex select-none items-center justify-center font-semibold transition-all duration-200 ease-soft",
        "disabled:cursor-not-allowed disabled:opacity-70",
        VARIANTS[variant],
        SIZES[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {loading ? (
        <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </Component>
  );
});

export default Button;
