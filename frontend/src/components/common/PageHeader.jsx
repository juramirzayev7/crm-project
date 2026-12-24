/** Sahifa sarlavhasi va o'ng tomondagi amallar. */
export default function PageHeader({ title, description, actions, children }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-[22px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 text-[13px] leading-5 text-muted">{description}</p>
        ) : null}
        {children}
      </div>

      {actions ? (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
