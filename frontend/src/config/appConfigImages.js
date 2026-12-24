/**
 * Login sahifasi uchun rasm manbalari.
 * Unsplash URL ishlamasa, komponentdagi gradient ko'rinadi.
 */
export const images = {
  loginHero:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=70",
  dashboardBanner:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=70",
};

/** Ism bo'yicha barqaror pastel rang. Rasm yuklanmasa shu rang ishlatiladi. */
const AVATAR_TONES = [
  "bg-indigo-100 text-indigo-700",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-violet-100 text-violet-700",
  "bg-teal-100 text-teal-700",
];

export const avatarTone = (id = 0) =>
  AVATAR_TONES[Math.abs(Number(id) || 0) % AVATAR_TONES.length];

/** ID bo'yicha tanish portret avatar. */
export const personPhoto = (id = 0) =>
  `https://i.pravatar.cc/96?img=${(Math.abs(Number(id) || 0) % 70) + 1}`;
