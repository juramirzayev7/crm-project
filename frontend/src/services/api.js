import axios from "axios";

/**
 * backend 2 serveri uchun yagona axios nusxasi.
 * Manzilni `.env` dagi VITE_API_URL orqali o'zgartirish mumkin.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://vercel.app",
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
    return "Serverga ulanib bo'lmadi. backend 2 ishga tushganini tekshiring (http://localhost:3333).";
  }
  if (error?.code === "ECONNABORTED")
    return "Server javobi juda kechikdi. Qayta urinib ko'ring.";

  return error?.message || "Xatolik yuz berdi.";
};

export default api;
