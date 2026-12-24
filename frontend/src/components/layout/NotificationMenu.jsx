import { useEffect, useRef, useState } from "react";
import {
  LuBell,
  LuCheckCheck,
  LuCircleAlert,
  LuClipboardList,
  LuUserX,
  LuWallet,
} from "react-icons/lu";
import { useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../services/api";
import { getNotifications } from "../../services/notificationService";
import { formatShortDate } from "../../utils/format";

const TYPE_STYLES = {
  debt: { icon: LuCircleAlert, tone: "bg-rose-50 text-rose-600" },
  lead: { icon: LuClipboardList, tone: "bg-sky-50 text-sky-600" },
  absence: { icon: LuUserX, tone: "bg-amber-50 text-amber-600" },
  payment: { icon: LuWallet, tone: "bg-emerald-50 text-emerald-600" },
};

const loadReadIds = () => [];

export default function NotificationMenu() {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [readIds, setReadIds] = useState(loadReadIds);

  const rootRef = useRef(null);

  const load = () => {
    setLoading(true);
    getNotifications()
      .then((list) => {
        setItems(list);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const handleClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const saveReadIds = (ids) => {
    setReadIds(ids);
  };

  const unreadCount = items.filter((item) => !readIds.includes(item.id)).length;

  const handleToggle = () => {
    if (!open) load();
    setOpen((prev) => !prev);
  };

  const handleItemClick = (item) => {
    if (!readIds.includes(item.id)) saveReadIds([...readIds, item.id]);
    setOpen(false);
    navigate(item.to);
  };

  const handleMarkAll = () => {
    saveReadIds(
      Array.from(new Set([...readIds, ...items.map((item) => item.id)])),
    );
  };

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Bildirishnomalar"
        aria-haspopup="menu"
        aria-expanded={open}
        className="relative grid size-9 place-items-center rounded-lg border border-line text-muted transition hover:bg-canvas hover:text-ink"
      >
        <LuBell className="size-4" />
        {unreadCount > 0 ? (
          <span className="absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white ring-2 ring-surface">
            {unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="menu"
          className="animate-modal-in absolute top-full right-0 z-40 mt-1.5 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-line bg-surface shadow-lg shadow-ink/5"
        >
          <div className="flex items-center justify-between border-b border-line px-3.5 py-3">
            <div>
              <p className="text-[12.5px] font-semibold text-ink">
                Bildirishnomalar
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {unreadCount > 0
                  ? `${unreadCount} ta yangi`
                  : "Hammasi o'qilgan"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleMarkAll}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-medium text-brand transition hover:bg-brand-soft disabled:cursor-default disabled:opacity-50"
            >
              <LuCheckCheck className="size-3.5" />
              O&apos;qildi
            </button>
          </div>

          <div className="max-h-[360px] overflow-y-auto">
            {loading ? (
              <div className="space-y-2 p-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-12 animate-pulse rounded-lg bg-canvas"
                  />
                ))}
              </div>
            ) : null}

            {!loading && error ? (
              <p className="px-3.5 py-6 text-center text-[11.5px] leading-5 text-rose-600">
                {error}
              </p>
            ) : null}

            {!loading && !error && items.length === 0 ? (
              <div className="px-3.5 py-8 text-center">
                <LuBell className="mx-auto size-5 text-subtle" />
                <p className="mt-2 text-[12px] font-medium text-ink">
                  Bildirishnoma yo&apos;q
                </p>
                <p className="mt-0.5 text-[11px] leading-5 text-muted">
                  Yangi murojaat, qarzdor o&apos;quvchi yoki davomat chiqsa shu
                  yerda ko&apos;rinadi.
                </p>
              </div>
            ) : null}

            {!loading && !error && items.length > 0 ? (
              <ul className="divide-y divide-line">
                {items.map((item) => {
                  const style = TYPE_STYLES[item.type] ?? {
                    icon: LuBell,
                    tone: "bg-canvas text-muted",
                  };
                  const Icon = style.icon;
                  const isUnread = !readIds.includes(item.id);

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleItemClick(item)}
                        className="flex w-full items-start gap-2.5 px-3.5 py-2.5 text-left transition hover:bg-canvas"
                      >
                        <span
                          className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg ${style.tone}`}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5">
                            <span className="truncate text-[12.5px] font-medium text-ink">
                              {item.title}
                            </span>
                            {isUnread ? (
                              <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                            ) : null}
                          </span>
                          <span className="mt-0.5 block truncate text-[11.5px] text-muted">
                            {item.description}
                          </span>
                          <span className="mt-0.5 block text-[10.5px] text-subtle">
                            {formatShortDate(item.date)}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
