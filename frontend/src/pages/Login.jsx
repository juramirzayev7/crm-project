import { useState } from "react";
import {
  LuCircleAlert,
  LuEye,
  LuEyeOff,
  LuGraduationCap,
  LuLock,
  LuMail,
} from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import LoginVisual from "../components/layout/LoginVisual";
import { appConfig } from "../config/appConfig";
import { getErrorMessage } from "../services/api";
import { login } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: appConfig.demoEmail,
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError("Email va parolni kiriting.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await login(form.email.trim(), form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-2">
      <div className="flex items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[380px]">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="grid size-9 place-items-center rounded-lg bg-brand text-white">
              <LuGraduationCap className="size-[18px]" />
            </span>
            <div>
              <p className="text-[13.5px] leading-4 font-semibold text-ink">
                {appConfig.name}
              </p>
              <p className="text-[11px] leading-4 text-muted">
                {appConfig.product}
              </p>
            </div>
          </div>

          <h2 className="text-[22px] font-semibold tracking-tight text-ink">
            Tizimga kirish
          </h2>
          <p className="mt-1.5 text-[13px] leading-5 text-muted">
            Davom etish uchun hisob ma'lumotlarini kiriting.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-[12.5px] font-medium text-ink"
              >
                Email
              </label>
              <div className="relative">
                <LuMail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@crm.uz"
                  className="field-base h-10 pl-9"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-[12.5px] font-medium text-ink"
              >
                Parol
              </label>
              <div className="relative">
                <LuLock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="field-base h-10 pr-10 pl-9"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"
                  }
                  className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-subtle transition hover:bg-canvas hover:text-ink"
                >
                  {showPassword ? (
                    <LuEyeOff className="size-4" />
                  ) : (
                    <LuEye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {error ? (
              <div className="flex items-start gap-2 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2.5 text-[12px] leading-5 text-rose-700">
                <LuCircleAlert className="mt-px size-3.5 shrink-0" />
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 flex h-10 w-full items-center justify-center rounded-lg bg-brand text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none disabled:opacity-70"
            >
              {loading ? "Kirilmoqda..." : "Kirish"}
            </button>
          </form>

          <div className="mt-6 rounded-lg border border-line bg-surface px-3.5 py-3">
            <p className="text-[11.5px] font-medium text-ink">
              Demo ma'lumotlar
            </p>
            <p className="mt-1 text-[11.5px] leading-5 text-muted">
              Email:{" "}
              <span className="font-medium text-ink">
                {appConfig.demoEmail}
              </span>
              <br />
              Parol:{" "}
              <span className="font-medium text-ink">
                {appConfig.demoPassword}
              </span>
            </p>
            <p className="mt-2 border-t border-line pt-2 text-[11px] leading-4 text-muted">
              Ma'lumotlar backend dan olinadi:
              https://crm-project-five-psi.vercel.app/api
            </p>
          </div>
        </div>
      </div>

      <LoginVisual />
    </div>
  );
}
