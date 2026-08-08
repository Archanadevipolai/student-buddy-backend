import cn from "../../utils/cn";

const PADDING = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({
  as: Component = "div",
  padding = "md",
  interactive = false,
  tone = "card",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        "rounded-2xl border border-line shadow-soft transition-all duration-200 ease-soft",
        tone === "card" && "bg-card",
        tone === "surface" && "bg-surface",
        tone === "accent" && "border-coral-200 bg-coral-50",
        interactive && "cursor-pointer hover:-translate-y-0.5 hover:border-coral-300 hover:shadow-lifted",
        PADDING[padding],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardHeader({ title, subtitle, action, className, children }) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        {title && <h3 className="text-h3 font-bold text-ink">{title}</h3>}
        {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
        {children}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardBody({ className, children }) {
  return <div className={cn("mt-5", className)}>{children}</div>;
}

export function CardFooter({ className, children }) {
  return (
    <div className={cn("mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4", className)}>
      {children}
    </div>
  );
}

export default Card;
