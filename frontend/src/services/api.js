import axios from "axios";

/**
 * backend 2 serveri uchun yagona axios nusxasi.
 * Manzilni `.env` dagi VITE_API_URL orqali o'zgartirish mumkin.
 * VITE_API_URL to'liq API manzilini o'z ichiga oladi (oxirida /api).
 */
const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "https://crm-project-five-psi.vercel.app/api"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

/** Backend xatolarini o'qiladigan matnga aylantiradi. */
export const getErrorMessage = (error) => {
  const data = error?.response?.data;

  if (typeof data === "string") return data;
  if (data?.error && typeof data.error === "string") return data.error;
  if (data?.errors?.[0]?.message) return data.errors[0].message;
  if (data?.message) return data.message;
  if (error?.code === "ERR_NETWORK") {
    return "Serverga ulanib bo'lmadi. Backend serverini tekshiring.";
  }
  if (error?.code === "ECONNABORTED")
    return "Server javobi juda kechikdi. Qayta urinib ko'ring.";

  return error?.message || "Xatolik yuz berdi.";
};

export default api;
