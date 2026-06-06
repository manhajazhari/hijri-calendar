export const AR_MONTHS_HIJRI = [
  "مُحَرَّم", "صَفَر", "ربيع الأول", "ربيع الآخر", "جُمادى الأولى", "جُمادى الآخرة",
  "رَجَب", "شَعْبان", "رَمَضان", "شَوَّال", "ذو القَعْدَة", "ذو الحِجَّة"
];

export const AR_WEEKDAYS = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

export const AR_GREG_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

export function toArabicDigits(s: string | number): string {
  return String(s).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[+d]);
}

export function formatTime12(hhmm: string): string {
  if (!hhmm) return "";
  const [hStr, mStr] = hhmm.split(":");
  let h = parseInt(hStr, 10);
  const m = mStr.slice(0, 2);
  const suffix = h >= 12 ? "م" : "ص";
  h = h % 12;
  if (h === 0) h = 12;
  return toArabicDigits(h) + ":" + toArabicDigits(m) + " " + suffix;
}

export function getFormattedDDMMYYYY(date: Date): string {
  const pad = (n: number) => (n < 10 ? "0" + n : "" + n);
  return `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}`;
}
