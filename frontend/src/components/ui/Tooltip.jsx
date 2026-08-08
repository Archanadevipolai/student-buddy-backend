import { useState } from "react";
import cn from "../../utils/cn";

const PLACEMENTS = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

/** CSS-only positioned tooltip; shows on hover and keyboard focus. */
export default function Tooltip({ content, placement = "top", className, children }) {
  const [visible, setVisible] = useState(false);

  if (!content) return children;

  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          className={cn(
            "absolute z-50 w-max max-w-xs animate-fade-in rounded-xl bg-ink px-3 py-1.5 text-xs font-medium text-background shadow-lifted",
            PLACEMENTS[placement],
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
