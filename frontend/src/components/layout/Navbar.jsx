import { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuLogOut, LuMenu } from "react-icons/lu";
import { useLocation, useNavigate } from "react-router-dom";
import { findPage } from "../../config/navigation";
import { getUser, logout } from "../../utils/auth";
import { initialsFromName } from "../../utils/format";
import NotificationMenu from "./NotificationMenu";

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const page = findPage(location.pathname);
  const user = getUser();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleClick = (event) => {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const today = new Intl.DateTimeFormat("uz-UZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-surface/85 px-4 backdrop-blur-md sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Menyuni ochish"
        className="grid size-9 place-items-center rounded-lg border border-line text-muted transition hover:bg-canvas hover:text-ink lg:hidden"
      >
        <LuMenu className="size-4" />
      </button>

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-[14.5px] leading-5 font-semibold tracking-tight text-ink">
          {page.label}
        </h2>
        <p className="hidden truncate text-[11.5px] leading-4 text-muted sm:block">
          {today}
        </p>
      </div>

      <NotificationMenu />

      <div className="h-6 w-px bg-line" />

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="flex items-center gap-2 rounded-lg py-1 pr-1 pl-1 transition hover:bg-canvas sm:pr-2"
        >
          <span className="grid size-8 place-items-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand ring-1 ring-indigo-100">
            {initialsFromName(user?.name)}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-[12.5px] leading-4 font-medium text-ink">
              {user?.name ?? "Foydalanuvchi"}
            </span>
            <span className="block text-[11px] leading-4 text-muted">
              {user?.role ?? "Administrator"}
            </span>
          </span>
          <LuChevronDown className="hidden size-3.5 text-subtle sm:block" />
        </button>

        {menuOpen ? (
          <div
            role="menu"
            className="animate-modal-in absolute top-full right-0 z-40 mt-1.5 w-60 overflow-hidden rounded-xl border border-line bg-surface shadow-lg shadow-ink/5"
          >
            <div className="border-b border-line px-3.5 py-3">
              <p className="text-[12.5px] font-medium text-ink">
                {user?.name ?? "Foydalanuvchi"}
              </p>
              <p className="mt-0.5 truncate text-[11.5px] text-muted">
                {user?.email ?? "admin@crm.uz"}
              </p>
            </div>
            <div className="p-1.5">
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium text-rose-600 transition hover:bg-rose-50"
              >
                <LuLogOut className="size-3.5" />
                Tizimdan chiqish
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
