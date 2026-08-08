/** Subtle warm blobs used behind page content. Purely decorative. */
export default function DecorativeShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="sb-blob -right-24 -top-24 h-72 w-72 bg-coral-200/45" />
      <span className="sb-blob left-1/3 top-1/2 h-64 w-64 bg-coral-100/50" />
      <span className="sb-blob -bottom-28 -left-20 h-80 w-80 bg-coral-300/25" />
    </div>
  );
}
