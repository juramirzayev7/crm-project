import { useEffect, useState } from "react";

/** Qidiruv qiymatini kechiktiradi — har bir harfda so'rov yubormaslik uchun. */
export default function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
