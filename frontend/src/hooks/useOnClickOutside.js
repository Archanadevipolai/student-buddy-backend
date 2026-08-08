import { useEffect } from "react";

/** Calls `handler` when a pointer event happens outside every provided ref. */
export default function useOnClickOutside(refs, handler, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;
    const list = Array.isArray(refs) ? refs : [refs];

    function onPointerDown(event) {
      const isInside = list.some((ref) => ref.current?.contains(event.target));
      if (!isInside) handler(event);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [refs, handler, enabled]);
}
