import cn from "../../utils/cn";

export default function Skeleton({ className, rounded = "rounded-xl", ...props }) {
  return (
    <div
      aria-hidden
      className={cn("sb-shimmer bg-coral-100/70", rounded, className)}
      {...props}
    />
  );
}

export function SkeletonText({ lines = 3, className }) {
  return (
    <div className={cn("space-y-2.5", className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          rounded="rounded-pill"
          className={cn("h-3.5", index === lines - 1 && "w-2/3")}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className }) {
  return (
    <div className={cn("sb-card p-5 sm:p-6", className)}>
      <Skeleton className="h-10 w-10" rounded="rounded-2xl" />
      <Skeleton rounded="rounded-pill" className="mt-4 h-4 w-1/3" />
      <SkeletonText lines={2} className="mt-3" />
    </div>
  );
}
