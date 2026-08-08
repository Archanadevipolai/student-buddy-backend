import cn from "../../utils/cn";

/**
 * Responsive data table.
 * columns: [{ key, header, align, className, render(row, index) }]
 * On small screens each row is rendered as a stacked card to avoid overflow.
 */
export default function Table({
  columns = [],
  data = [],
  rowKey = (row, index) => row?._id ?? row?.id ?? index,
  onRowClick,
  emptyState = null,
  className,
}) {
  if (!data.length && emptyState) return emptyState;

  return (
    <div className={cn("w-full", className)}>
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-card shadow-soft md:block">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-coral-50/60">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    "px-5 py-3.5 text-left text-xs font-bold tracking-wide text-ink-muted",
                    column.align === "right" && "text-right",
                    column.align === "center" && "text-center",
                    column.className,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={rowKey(row, index)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  "border-b border-line last:border-0 transition-colors",
                  onRowClick && "cursor-pointer hover:bg-coral-50/70",
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-5 py-4 align-middle text-ink",
                      column.align === "right" && "text-right",
                      column.align === "center" && "text-center",
                      column.className,
                    )}
                  >
                    {column.render ? column.render(row, index) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {data.map((row, index) => (
          <div
            key={rowKey(row, index)}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
            className={cn(
              "rounded-2xl border border-line bg-card p-4 shadow-soft",
              onRowClick && "cursor-pointer active:bg-coral-50",
            )}
          >
            {columns.map((column) => (
              <div
                key={column.key}
                className="flex items-start justify-between gap-4 py-1.5 text-sm"
              >
                <span className="font-semibold text-ink-muted">{column.header}</span>
                <span className="min-w-0 text-right text-ink">
                  {column.render ? column.render(row, index) : row[column.key]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
