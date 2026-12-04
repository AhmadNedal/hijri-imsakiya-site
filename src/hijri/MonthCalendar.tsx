import { GregorianDate, HijriCalendar, HijriCalendarProviders, getDayName, getMonthName, type HijriCalendarProvider, type HijriMonthView } from "@hijricalendar/core";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import { digits, formatGregorian, todayLocal } from "../util";

function hypotheticalAnnouncement(year: number, month: number): { calendar: HijriCalendarProvider; calculated: string; announced: string } | null {
  const uq = HijriCalendarProviders.ummAlQura;
  const start = HijriCalendar.toGregorian({ year, month, day: 1 });
  for (const shift of [1, -1]) {
    const announced = start.addDays(shift);
    try {
      const calendar = HijriCalendarProviders.withMonthStarts(uq, [{ year, month, gregorianDate: announced }]);
      return { calendar, calculated: start.toString(), announced: announced.toString() };
    } catch {
    }
  }
  return null;
}

export function MonthCalendar() {
  const { t, lang } = useI18n();
  const today = useMemo(() => todayLocal(), []);
  const todayHijri = useMemo(() => HijriCalendar.toHijri(today), [today]);
  const [ym, setYm] = useState({ year: todayHijri.year, month: todayHijri.month });
  const [firstDay, setFirstDay] = useState(lang === "ar" ? 6 : 0);
  const [announce, setAnnounce] = useState(false);

  const scenario = useMemo(() => (announce ? hypotheticalAnnouncement(ym.year, ym.month) : null), [announce, ym]);
  const calendar = scenario?.calendar ?? HijriCalendarProviders.ummAlQura;
  const view: HijriMonthView = useMemo(
    () => HijriCalendar.getMonthView(ym.year, ym.month, { calendar, firstDayOfWeek: firstDay }),
    [ym, calendar, firstDay],
  );
  const previous = useMemo(() => {
    const prev = HijriCalendar.addMonths({ year: ym.year, month: ym.month, day: 1 }, -1);
    return { month: prev.month, days: HijriCalendar.getDaysInMonth(prev.year, prev.month, { calendar }) };
  }, [ym, calendar]);

  const move = (delta: number) => {
    const next = HijriCalendar.addMonths({ year: ym.year, month: ym.month, day: 1 }, delta);
    setYm({ year: next.year, month: next.month });
  };
  const canPrev = !(ym.year === 1318 && ym.month <= 2);
  const canNext = !(ym.year === 1500 && ym.month === 12);

  return (
    <div className="month">
      <div className="month__head">
        <button type="button" className="icon-btn" onClick={() => move(-1)} disabled={!canPrev} aria-label={t.common.prev}>
          <span aria-hidden="true">{lang === "ar" ? "›" : "‹"}</span>
        </button>
        <div className="month__title" aria-live="polite">
          <span className="month__name">
            {getMonthName(ym.month, lang)} {digits(ym.year, lang)}
          </span>
          <span className="month__span">
            {formatGregorian(view.start, lang)} – {formatGregorian(view.end, lang)}{lang === "ar" ? "، " : ", "}{t.hijri.daysInMonth(digits(view.daysInMonth, lang))}
          </span>
        </div>
        <button type="button" className="icon-btn" onClick={() => move(1)} disabled={!canNext} aria-label={t.common.next}>
          <span aria-hidden="true">{lang === "ar" ? "‹" : "›"}</span>
        </button>
      </div>

      <div className="month__controls">
        <label className="field field--inline">
          <span className="field__label">{t.hijri.firstDay}</span>
          <select className="field__control" value={firstDay} onChange={(e) => setFirstDay(Number(e.target.value))}>
            {[6, 0, 1].map((d) => (
              <option key={d} value={d}>
                {getDayName(d, lang)}
              </option>
            ))}
          </select>
        </label>
        <label className="switch">
          <input type="checkbox" checked={announce} onChange={(e) => setAnnounce(e.target.checked)} />
          <span className="switch__track" aria-hidden="true" />
          <span>{t.hijri.announce}</span>
        </label>
      </div>

      <table className="month__grid">
        <caption className="sr-only">
          {getMonthName(ym.month, lang)} {ym.year}
        </caption>
        <thead>
          <tr>
            {view.weeks[0]!.map((d) => (
              <th key={d.dayOfWeek} scope="col" abbr={getDayName(d.dayOfWeek, lang)} className={d.dayOfWeek === 5 ? "is-friday" : undefined}>
                {lang === "ar" ? getDayName(d.dayOfWeek, "ar").replace("ال", "") : getDayName(d.dayOfWeek, "en").slice(0, 3)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {view.weeks.map((week, w) => (
            <tr key={w}>
              {week.map((d) => {
                const isToday = d.gregorian.equals(today);
                const cls = [d.isCurrentMonth ? "" : "is-outside", isToday ? "is-today" : "", d.dayOfWeek === 5 ? "is-friday" : ""].filter(Boolean).join(" ");
                return (
                  <td key={d.gregorian.toString()} className={cls || undefined}>
                    <span className="cell__hijri">{d.hijri ? digits(d.hijri.day, lang) : ""}</span>
                    <span className="cell__greg">{digits(d.gregorian.day, lang)}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="month__note" aria-live="polite">
        {announce
          ? scenario
            ? `${t.hijri.announceOn(formatGregorian(GregorianDate.parse(scenario.calculated), lang), formatGregorian(GregorianDate.parse(scenario.announced), lang))} ${getMonthName(previous.month, lang)}: ${t.hijri.daysInMonth(digits(previous.days, lang))}.`
            : t.hijri.announceNone
          : t.hijri.announceOff}
      </p>
    </div>
  );
}
