const TONES = {
  green: {
    chip: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  red: { chip: "bg-rose-50 text-rose-700 ring-rose-100", dot: "bg-rose-500" },
  yellow: {
    chip: "bg-amber-50 text-amber-700 ring-amber-100",
    dot: "bg-amber-500",
  },
  blue: { chip: "bg-sky-50 text-sky-700 ring-sky-100", dot: "bg-sky-500" },
  slate: {
    chip: "bg-slate-100 text-slate-600 ring-slate-200",
    dot: "bg-slate-400",
  },
};

/**
 * Status matnini rangga aylantiradi.
 * Yangi status qo'shsangiz, faqat shu jadvalga kalit so'z qo'shing.
 */
const KEYWORDS = [
  {
    tone: "green",
    words: ["faol", "keldi", "tasdiq", "success", "active", "present"],
  },
  {
    tone: "red",
    words: [
      "qarzdor",
      "kelmadi",
      "rad etildi",
      "bekor",
      "blok",
      "absent",
      "cancelled",
      "failed",
    ],
  },
  {
    tone: "yellow",
    words: ["kutilmoqda", "ta'tilda", "kechikdi", "yangi", "pending"],
  },
  {
    tone: "blue",
    words: [
      "bog'lanildi",
      "sababli",
      "sotuvga aylantirildi",
      "bitirgan",
      "info",
    ],
  },
];

const detectTone = (status) => {
  const text = String(status ?? "").toLowerCase();
  const found = KEYWORDS.find((entry) =>
    entry.words.some((word) => text.includes(word)),
  );
  return found?.tone ?? "slate";
};

export default function StatusBadge({ status, tone, className = "" }) {
  if (!status) return <span className="text-subtle">—</span>;

  const resolved = TONES[tone] ?? TONES[detectTone(status)];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap ring-1 ring-inset ${resolved.chip} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${resolved.dot}`} />
      {status}
    </span>
  );
}
