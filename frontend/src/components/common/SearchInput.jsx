import { LuSearch, LuX } from "react-icons/lu";

/**
 * Qidiruv maydoni. Debounce mantiqi sahifa ichida (`useDebounce`) bajariladi.
 */
export default function SearchInput({
  value,
  onChange,
  placeholder = "Qidirish...",
  className = "",
  id,
}) {
  const hasValue = Boolean(value);

  return (
    <div className={`relative ${className}`}>
      <LuSearch className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
        className="field-base h-9 pr-9 pl-9 [&::-webkit-search-cancel-button]:hidden"
      />
      {hasValue ? (
        <button
          type="button"
          onClick={() => onChange({ target: { value: "" } })}
          aria-label="Qidiruvni tozalash"
          className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-subtle transition hover:bg-canvas hover:text-ink"
        >
          <LuX className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
