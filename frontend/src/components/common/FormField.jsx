/** Forma maydoni: label, izoh va xato holati. */
export default function FormField({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  className = "",
  children,
}) {
  return (
    <div className={className}>
      {label ? (
        <label
          htmlFor={htmlFor}
          className="mb-1.5 block text-[12.5px] font-medium text-ink"
        >
          {label}
          {required ? <span className="ml-0.5 text-rose-500">*</span> : null}
        </label>
      ) : null}

      {children}

      {error ? (
        <p className="mt-1 text-[11.5px] font-medium text-rose-600">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-[11.5px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
