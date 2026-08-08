import { ChevronLeft, ChevronRight } from "lucide-react";
import cn from "../../utils/cn";

function buildRange(page, total) {
  const pages = [];
  const push = (value) => pages.push(value);

  if (total <= 7) {
    for (let i = 1; i <= total; i += 1) push(i);
    return pages;
  }

  push(1);
  if (page > 3) push("…");
  for (let i = Math.max(2, page - 1); i <= Math.min(total - 1, page + 1); i += 1) push(i);
  if (page < total - 2) push("…");
  push(total);
  return pages;
}

export default function Pagination({
  page = 1,
  totalPages = 1,
  onChange,
  className,
  summary,
}) {
  if (totalPages <= 1 && !summary) return null;

  const pages = buildRange(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "flex flex-col items-center justify-between gap-3 sm:flex-row",
        className,
      )}
    >
      {summary && <p className="text-sm text-ink-muted">{summary}</p>}

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange?.(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-ink-muted transition-colors hover:border-coral-300 hover:text-ink disabled:opacity-40 disabled:hover:border-line"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {pages.map((item, index) =>
          item === "…" ? (
            <span key={`gap-${index}`} className="px-1.5 text-sm text-ink-subtle">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onChange?.(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                "h-9 min-w-9 rounded-xl px-3 text-sm font-semibold transition-colors",
                item === page
                  ? "bg-coral-500 text-white shadow-glow"
                  : "border border-line bg-card text-ink-muted hover:border-coral-300 hover:text-ink",
              )}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onChange?.(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-ink-muted transition-colors hover:border-coral-300 hover:text-ink disabled:opacity-40 disabled:hover:border-line"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
