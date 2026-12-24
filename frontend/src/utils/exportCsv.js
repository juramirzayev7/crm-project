/**
 * CSV eksport yordamchisi.
 * Excel o'zbek/rus lokalida `;` ajratgichni va UTF-8 BOM ni kutadi.
 */

const BOM = "\uFEFF";
const DELIMITER = ";";
const LINE_BREAK = "\r\n";

/** Qiymatni CSV qoidasi bo'yicha escape qiladi. */
export const escapeCsvValue = (value) => {
  if (value === null || value === undefined) return "";
  const text = String(value);
  if (/["\n\r;]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
};

/**
 * columns: [{ header, key? , value?(row) }]
 * rows: massiv
 */
export const buildCsv = (columns, rows = []) => {
  const header = columns
    .map((column) => escapeCsvValue(column.header))
    .join(DELIMITER);
  const body = rows.map((row) =>
    columns
      .map((column) =>
        escapeCsvValue(
          typeof column.value === "function"
            ? column.value(row)
            : row[column.key],
        ),
      )
      .join(DELIMITER),
  );

  return [header, ...body].join(LINE_BREAK);
};

/** Mahalliy sana: YYYY-MM-DD */
export const todayStamp = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

/** Brauzerda `Blob` + `URL.createObjectURL` orqali faylni yuklaydi. */
export const downloadCsv = ({ filename, columns, rows = [] }) => {
  const blob = new Blob([`${BOM}${buildCsv(columns, rows)}`], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
