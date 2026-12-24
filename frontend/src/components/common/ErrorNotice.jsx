import { LuCircleAlert } from "react-icons/lu";

/** API yoki validatsiya xatosini ko'rsatadi. */
export default function ErrorNotice({ message, className = "" }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`flex items-start gap-2 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2.5 text-[12px] leading-5 text-rose-700 ${className}`}
    >
      <LuCircleAlert className="mt-px size-3.5 shrink-0" />
      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
}
