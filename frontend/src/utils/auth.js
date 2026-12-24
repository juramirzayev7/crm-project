import api from "../services/api";

/**
 * Autentifikatsiya backend orqali ishlaydi: foydalanuvchi PostgreSQL `users`
 * jadvalida saqlanadi. Brauzerda faqat joriy sessiya tokeni (sessionStorage)
 * saqlanadi, localStorage ishlatilmaydi.
 */

const SESSION_KEY = "crm_session";

const readSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
};

export const getUser = () => readSession()?.user ?? null;

export const getToken = () => readSession()?.token ?? null;

export const isAuthenticated = () => Boolean(getToken());

export const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
  return data.user;
};

export const logout = () => {
  sessionStorage.removeItem(SESSION_KEY);
};
