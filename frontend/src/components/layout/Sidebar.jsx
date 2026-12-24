import { LuGraduationCap, LuLogOut, LuX } from "react-icons/lu";
import { NavLink, useNavigate } from "react-router-dom";
import { appConfig } from "../../config/appConfig";
import { navSections } from "../../config/navigation";
import { getUser, logout } from "../../utils/auth";
import { initialsFromName } from "../../utils/format";

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `group relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition ${
          isActive
            ? "bg-brand-soft text-brand-dark"
            : "text-muted hover:bg-canvas hover:text-ink"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand transition-opacity ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
          <Icon
            className={`size-4 shrink-0 ${isActive ? "text-brand" : "text-subtle group-hover:text-muted"}`}
          />
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {open ? (
        <div
          className="animate-fade-in fixed inset-0 z-40 bg-ink/30 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-line bg-surface transition-transform duration-200 lg:translate-x-0 ${
          open ? "animate-drawer-in translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-line px-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand text-white shadow-sm shadow-brand/25">
            <LuGraduationCap className="size-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] leading-4 font-semibold tracking-tight text-ink">
              {appConfig.name}
            </p>
            <p className="mt-0.5 text-[11px] leading-4 text-muted">
              {appConfig.product}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Menyuni yopish"
            className="grid size-8 place-items-center rounded-lg text-muted hover:bg-canvas hover:text-ink lg:hidden"
          >
            <LuX className="size-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navSections.map((section) => (
            <div key={section.title} className="mb-5 last:mb-0">
              <p className="mb-1.5 px-2.5 text-[10.5px] font-semibold tracking-[0.08em] text-subtle uppercase">
                {section.title}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => (
                  <NavItem key={item.path} item={item} onNavigate={onClose} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-line p-3">
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand ring-1 ring-indigo-100">
              {initialsFromName(user?.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] leading-4 font-medium text-ink">
                {user?.name ?? "Foydalanuvchi"}
              </p>
              <p className="mt-0.5 truncate text-[11px] leading-4 text-muted">
                {user?.role ?? "Administrator"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Chiqish"
              title="Chiqish"
              className="grid size-7 place-items-center rounded-md text-subtle transition hover:bg-canvas hover:text-rose-600"
            >
              <LuLogOut className="size-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
