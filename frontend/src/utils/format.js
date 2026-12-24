/**
 * Kichik formatlash yordamchilari.
 * Universal: matn, pul va sana ko'rinishini bir joydan boshqarish uchun.
 */

export const formatSum = (value, { withCurrency = true } = {}) => {
  const amount = Number(value) || 0;
  const formatted = new Intl.NumberFormat("uz-UZ", {
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/,/g, " ");

  return withCurrency ? `${formatted} so'm` : formatted;
};

export const formatNumber = (value) =>
  new Intl.NumberFormat("uz-UZ").format(Number(value) || 0);

export const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const months = [
    "yanv",
    "fev",
    "mart",
    "apr",
    "may",
    "iyun",
    "iyul",
    "avg",
    "sen",
    "okt",
    "noy",
    "dek",
  ];

  return `${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}`;
};

export const formatShortDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}.${date.getFullYear()}`;
};

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const initials = (firstName = "", lastName = "") => {
  const first = String(firstName).trim().charAt(0);
  const last = String(lastName).trim().charAt(0);
  return `${first}${last}`.toUpperCase() || "?";
};

export const initialsFromName = (name = "") => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  const first = parts[0].charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
  return `${first}${last}`.toUpperCase();
};

export const fullName = (item) =>
  [item?.firstName, item?.lastName].filter(Boolean).join(" ") || "—";

export const money = formatSum;
