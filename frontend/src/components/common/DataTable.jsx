import { LuInbox } from "react-icons/lu";

/**
 * Universal jadval.
 * columns: [{ key, header, render?, align?, className?, width? }]
 */
export default function DataTable({
  columns = [],
  data = [],
  loading = false,
  rowKey = "id",
  emptyTitle = "Ma'lumot topilmadi",
  emptyDescription = "Qidiruv yoki filtrlarni o'zgartirib ko'ring.",
  emptyAction = null,
  footer = null,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="bg-canvas">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  style={column.width ? { width: column.width } : undefined}
                  className={`px-5 py-3 text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap text-muted uppercase ${
                    column.align === "right" ? "text-right" : ""
                  } ${column.className ?? ""}`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, rowIndex) => (
                <tr
                  key={`skeleton-${rowIndex}`}
                  className="border-t border-line"
                >
                  {columns.map((column) => (
                    <td key={column.key} className="px-5 py-4">
                      <div className="h-3.5 w-full max-w-[140px] animate-pulse rounded bg-line" />
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-14">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-3 grid size-11 place-items-center rounded-xl bg-canvas text-subtle ring-1 ring-line">
                      <LuInbox className="size-5" />
                    </div>
                    <p className="text-sm font-medium text-ink">{emptyTitle}</p>
                    <p className="mt-1 max-w-xs text-[13px] leading-5 text-muted">
                      {emptyDescription}
                    </p>
                    {emptyAction ? (
                      <div className="mt-4">{emptyAction}</div>
                    ) : null}
                  </div>
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr
                  key={item[rowKey]}
                  className="border-t border-line transition-colors hover:bg-canvas/70"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-5 py-3.5 text-[13px] text-ink ${
                        column.align === "right" ? "text-right" : ""
                      }`}
                    >
                      {column.render
                        ? column.render(item)
                        : (item[column.key] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {footer ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/60 px-5 py-3">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
