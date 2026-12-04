import { GregorianDate, HijriFormat, type CalendarId } from "@hijricalendar/core";
import type { Lang } from "./i18n";

export function todayLocal(): GregorianDate {
  const now = new Date();
  return new GregorianDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function formatGregorian(date: GregorianDate, lang: Lang, withWeekday = false): string {
  const locale = lang === "ar" ? "ar-u-ca-gregory-nu-arab" : "en-GB-u-ca-gregory";
  return new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withWeekday ? { weekday: "long" as const } : {}),
  }).format(date.toDate("UTC"));
}

export function hijriFormat(lang: Lang, long = false): HijriFormat {
  if (lang === "ar") return long ? HijriFormat.ArabicLong : HijriFormat.Arabic;
  return long ? HijriFormat.EnglishLong : HijriFormat.English;
}

export function digits(value: number | string, lang: Lang): string {
  const text = String(value);
  return lang === "ar" ? text.replace(/[0-9]/g, (d) => String.fromCharCode(0x0660 + Number(d))) : text;
}

export const CALENDARS: readonly CalendarId[] = ["umalqura", "islamic-civil", "islamic-tbla"];
