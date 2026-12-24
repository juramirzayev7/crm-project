/**
 * To'lov holati yordamchilari.
 * Backend 2 da studentning `status` va `balance` maydonlari mavjud —
 * shu ikkalasi asosida qarzdor/to'langan holati aniqlanadi.
 */

export const PAYMENT_TABS = [
  { value: "all", label: "Barchasi" },
  { value: "paid", label: "To'langan" },
  { value: "debtor", label: "Qarzdorlar" },
];

/** O'quvchi qarzdormi: statusida "qarzdor" bor yoki balans manfiy. */
export const isDebtor = (student) => {
  if (!student) return false;
  const status = String(student.status ?? "").toLowerCase();
  return status.includes("qarzdor") || Number(student.balance ?? 0) < 0;
};

/** Tab qiymati bo'yicha o'quvchi mos keladimi. */
export const matchesPaymentTab = (student, tab) => {
  if (tab === "debtor") return isDebtor(student);
  if (tab === "paid") return !isDebtor(student);
  return true;
};

/** Tab yonidagi sanoq. */
export const countByPaymentTab = (students, tab) =>
  students.filter((student) => matchesPaymentTab(student, tab)).length;
