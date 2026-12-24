import { LuArrowDownRight, LuArrowUpRight } from "react-icons/lu";

/** Dashboard statistik kartochkasi. */
export default function StatCard({ label, value, icon: Icon, hint, trend }) {
  const positive = trend?.positive ?? true;

  return (
    <div className="rounded-xl border border-line bg-surface p-4 transition hover:border-line-strong/70 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[12.5px] font-medium text-muted">{label}</p>
        {Icon ? (
          <span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-brand ring-1 ring-indigo-100">
            <Icon className="size-4" />
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-[22px] leading-7 font-semibold tracking-tight text-ink">
        {value}
      </p>

      <div className="mt-1.5 flex items-center gap-1.5">
        {trend ? (
          <span
            className={`inline-flex items-center gap-0.5 text-[11.5px] font-medium ${
              positive ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {positive ? (
              <LuArrowUpRight className="size-3.5" />
            ) : (
              <LuArrowDownRight className="size-3.5" />
            )}
            {trend.value}
          </span>
        ) : null}
        {hint ? <span className="text-[11.5px] text-muted">{hint}</span> : null}
      </div>
    </div>
  );
}
