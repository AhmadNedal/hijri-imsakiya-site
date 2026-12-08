import { getDaysInMonth, toGregorian, toHijri } from "@hijricalendar/core";
import type { Lang } from "../i18n";

export interface Occasion {
  key: string;
  name: Record<Lang, string>;
  hijri: { year: number; month: number; day: number };
  start: string;
  end: string;
  days: number;
  daysLeft: number;
  ongoing: boolean;
}

const DEFS: { key: string; month: number; day: number; days: number | "month" | "rest"; ar: string; en: string }[] = [
  { key: "islamic-new-year", month: 1, day: 1, days: 1, ar: "رأس السنة الهجرية", en: "Islamic New Year" },
  { key: "ashura", month: 1, day: 10, days: 1, ar: "يوم عاشوراء", en: "Day of Ashura" },
  { key: "ramadan", month: 9, day: 1, days: "month", ar: "شهر رمضان", en: "Ramadan" },
  { key: "last-ten-nights", month: 9, day: 21, days: "rest", ar: "العشر الأواخر من رمضان", en: "Last ten nights of Ramadan" },
  { key: "eid-al-fitr", month: 10, day: 1, days: 3, ar: "عيد الفطر", en: "Eid al-Fitr" },
  { key: "dhul-hijjah-ten", month: 12, day: 1, days: 10, ar: "العشر الأوائل من ذي الحجة", en: "First ten days of Dhul Hijjah" },
  { key: "day-of-arafah", month: 12, day: 9, days: 1, ar: "يوم عرفة", en: "Day of Arafah" },
  { key: "eid-al-adha", month: 12, day: 10, days: 4, ar: "عيد الأضحى وأيام التشريق", en: "Eid al-Adha and the days of Tashreeq" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function forYear(year: number): Omit<Occasion, "daysLeft" | "ongoing">[] {
  return DEFS.map((o) => {
    const length = getDaysInMonth(year, o.month);
    const days = o.days === "month" ? length : o.days === "rest" ? length - o.day + 1 : o.days;
    const g = toGregorian({ year, month: o.month, day: o.day });
    const start = `${g.year}-${pad(g.month)}-${pad(g.day)}`;
    return { key: o.key, name: { ar: o.ar, en: o.en }, hijri: { year, month: o.month, day: o.day }, start, end: addDays(start, days - 1), days };
  });
}

export function todayIso(now = new Date()): string {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function upcomingOccasions(today: string, limit = 5): Occasion[] {
  const { year } = toHijri(today);
  return [year, year + 1]
    .filter((y) => y <= 1500)
    .flatMap(forYear)
    .filter((o) => o.end >= today)
    .slice(0, limit)
    .map((o) => {
      const daysLeft = Math.max(0, Math.round((Date.parse(`${o.start}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 864e5));
      return { ...o, daysLeft, ongoing: o.start <= today };
    });
}
