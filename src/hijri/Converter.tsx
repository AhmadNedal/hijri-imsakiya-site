import { HijriCalendar, HijriCalendarProviders, HijriDate, getMonthName, type CalendarId } from "@hijricalendar/core";
import { useId, useMemo, useState } from "react";
import { useI18n, type Copy } from "../i18n";
import { CALENDARS, formatGregorian, hijriFormat, todayLocal } from "../util";

type Mode = "toHijri" | "toGregorian";

function calendarName(id: CalendarId, t: Copy): string {
  return id === "umalqura" ? t.common.umalqura : id === "islamic-civil" ? t.common.civil : t.common.tbla;
}

export function Converter({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useI18n();
  const ids = useId();
  const today = useMemo(() => todayLocal(), []);
  const todayHijri = useMemo(() => HijriCalendar.toHijri(today), [today]);
  const [mode, setMode] = useState<Mode>("toHijri");
  const [calendar, setCalendar] = useState<CalendarId>("umalqura");
  const [gregorian, setGregorian] = useState(today.toString());
  const [hy, setHy] = useState(todayHijri.year);
  const [hm, setHm] = useState(todayHijri.month);
  const [hd, setHd] = useState(todayHijri.day);

  const result = useMemo(() => {
    const provider = HijriCalendarProviders.get(calendar);
    const range = () => t.hijri.outOfRange(String(provider.minSupportedGregorianDate), String(provider.maxSupportedGregorianDate));
    if (mode === "toHijri") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(gregorian)) return { error: range() };
      try {
        const hijri = HijriCalendar.toHijri(gregorian, { calendar });
        return {
          main: HijriCalendar.formatHijri(hijri, { calendar, format: hijriFormat(lang, true) }),
          other: HijriCalendar.formatHijri(hijri, { calendar, format: hijriFormat(lang === "ar" ? "en" : "ar", true) }),
          iso: hijri.toString(),
        };
      } catch {
        return { error: range() };
      }
    }
    const date = { year: hy, month: hm, day: hd };
    if (!HijriCalendar.isValid(date, { calendar })) {
      try {
        const days = HijriCalendar.getDaysInMonth(hy, hm, { calendar });
        return { error: hd > days ? t.hijri.notExist(days) : range() };
      } catch {
        return { error: t.hijri.outOfRange(String(provider.minSupportedDate), String(provider.maxSupportedDate)) };
      }
    }
    const g = HijriCalendar.toGregorian(date, { calendar });
    return {
      main: formatGregorian(g, lang, true),
      other: HijriCalendar.formatHijri(new HijriDate(hy, hm, hd), { calendar, format: hijriFormat(lang, true) }),
      iso: g.toString(),
    };
  }, [mode, calendar, gregorian, hy, hm, hd, lang, t]);

  return (
    <div className={`converter${compact ? " converter--compact" : ""}`}>
      {!compact && (
        <div className="segmented" role="radiogroup" aria-label={t.hijri.converterTitle}>
          {(["toHijri", "toGregorian"] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={mode === m} className="segmented__item" onClick={() => setMode(m)}>
              {m === "toHijri" ? t.hijri.toHijri : t.hijri.toGregorian}
            </button>
          ))}
        </div>
      )}

      <div className="converter__inputs">
        {mode === "toHijri" ? (
          <label className="field">
            <span className="field__label">{t.hijri.gregorianInput}</span>
            <input
              type="date"
              className="field__control"
              value={gregorian}
              min="0622-07-18"
              max="9999-10-01"
              onChange={(e) => setGregorian(e.target.value)}
            />
          </label>
        ) : (
          <div className="field-row">
            <label className="field">
              <span className="field__label">{t.common.day}</span>
              <input type="number" className="field__control" min={1} max={30} value={hd} onChange={(e) => setHd(Number(e.target.value) || 1)} />
            </label>
            <label className="field field--grow">
              <span className="field__label">{t.common.month}</span>
              <select className="field__control" value={hm} onChange={(e) => setHm(Number(e.target.value))}>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}. {getMonthName(i + 1, lang)}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field__label">{t.common.year}</span>
              <input type="number" className="field__control" min={1} max={9665} value={hy} onChange={(e) => setHy(Number(e.target.value) || 1)} />
            </label>
          </div>
        )}
        {!compact && (
          <label className="field">
            <span className="field__label" id={`${ids}-cal`}>{t.common.calendar}</span>
            <select className="field__control" value={calendar} onChange={(e) => setCalendar(e.target.value as CalendarId)}>
              {CALENDARS.map((id) => (
                <option key={id} value={id}>
                  {calendarName(id, t)}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <output className="converter__result" aria-live="polite">
        {"error" in result ? (
          <p className="converter__error">{result.error}</p>
        ) : (
          <>
            <span className="converter__main">{result.main}</span>
            <span className="converter__other" lang={mode === "toHijri" ? (lang === "ar" ? "en" : "ar") : lang}>{result.other}</span>
            <code className="converter__iso" dir="ltr">{result.iso}</code>
          </>
        )}
      </output>
    </div>
  );
}
