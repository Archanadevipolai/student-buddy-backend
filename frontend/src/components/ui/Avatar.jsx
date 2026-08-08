import { useState } from "react";
import cn from "../../utils/cn";
import { initialsOf } from "../../utils/format";

const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
  xl: "h-20 w-20 text-2xl",
};

export default function Avatar({ name = "", src, size = "md", className, ...props }) {
  const [broken, setBroken] = useState(false);
  const showImage = src && !broken;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-coral-200 bg-coral-100 font-bold uppercase text-coral-700",
        SIZES[size],
        className,
      )}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden>{initialsOf(name) || "?"}</span>
      )}
      {!showImage && <span className="sr-only">{name}</span>}
    </span>
  );
}
