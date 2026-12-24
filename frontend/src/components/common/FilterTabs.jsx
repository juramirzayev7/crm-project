/**
 * Jadval tepasidagi tezkor filtr tablari.
 * tabs: [{ value, label, count? }]
 */
export default function FilterTabs({
  tabs = [],
  value,
  onChange,
  className = "",
}) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-surface p-1 ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.value === value;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[12px] font-medium transition ${
              active
                ? "bg-brand text-white shadow-sm shadow-brand/25"
                : "text-muted hover:bg-canvas hover:text-ink"
            }`}
          >
            {tab.label}
            {typeof tab.count === "number" ? (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-canvas text-subtle ring-1 ring-line"
                }`}
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
