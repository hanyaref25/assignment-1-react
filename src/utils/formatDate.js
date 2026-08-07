const arabicMonths = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const arabicIndicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

function toArabicIndicDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => arabicIndicDigits[d]);
}

export function formatArabicDate(isoDate) {
  const date = new Date(isoDate);
  const day = toArabicIndicDigits(String(date.getDate()).padStart(2, "0"));
  const month = arabicMonths[date.getMonth()];
  const year = toArabicIndicDigits(date.getFullYear());
  return `${day} ${month} ${year}`;
}

export { toArabicIndicDigits };
