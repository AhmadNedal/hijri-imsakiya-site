import { HijriCalendar, getMonthName, type HijriCalendarDay } from "@hijricalendar/core";
import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import { digits, formatGregorian, todayLocal } from "../util";

const SIZE = 440;
const C = SIZE / 2;
const RING = 168;
const MOON = 9;

function moonPath(cx: number, cy: number, r: number, p: number): string {
  const waxing = p < 0.5;
  const rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
  const outerSweep = waxing ? 1 : 0;
  const termSweep = waxing ? (p < 0.25 ? 0 : 1) : p < 0.75 ? 0 : 1;
  return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r} A ${rx} ${r} 0 0 ${termSweep} ${cx} ${cy - r} Z`;
}

export function Astrolabe() {
  const { lang, t } = useI18n();
  const today = useMemo(() => todayLocal(), []);
  const todayHijri = useMemo(() => HijriCalendar.toHijri(today), [today]);
  const days: readonly HijriCalendarDay[] = useMemo(
    () => HijriCalendar.getMonthView(todayHijri.year, todayHijri.month).days,
    [todayHijri],
  );
  const [focus, setFocus] = useState<HijriCalendarDay | null>(null);
  const shown = focus ?? days[todayHijri.day - 1]!;
  const count = days.length;

  const angleOf = (index: number) => {
    const turn = (index / count) * 2 * Math.PI;
    return lang === "ar" ? -turn : turn;
  };

  return (
    <figure className="dial">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="dial__svg" role="group" aria-label={t.dial.caption}>
        <defs>
          <radialGradient id="dial-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1C2A6B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0E1433" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={C} cy={C} r={C - 4} fill="url(#dial-glow)" />
        <circle cx={C} cy={C} r={RING + 34} className="dial__ring dial__ring--outer" />
        <circle cx={C} cy={C} r={RING + 22} className="dial__ring" />
        <circle cx={C} cy={C} r={RING - 22} className="dial__ring" />
        <circle cx={C} cy={C} r={92} className="dial__ring dial__ring--inner" />
        {Array.from({ length: count * 5 }, (_, i) => {
          const a = (i / (count * 5)) * 2 * Math.PI;
          const long = i % 5 === 0;
          const r1 = RING + 22;
          const r2 = RING + (long ? 34 : 28);
          return (
            <line
              key={i}
              x1={C + r1 * Math.sin(a)}
              y1={C - r1 * Math.cos(a)}
              x2={C + r2 * Math.sin(a)}
              y2={C - r2 * Math.cos(a)}
              className={long ? "dial__tick dial__tick--long" : "dial__tick"}
            />
          );
        })}
        {(() => {
          const a = angleOf(shown.hijri ? shown.hijri.day - 1 : 0);
          return (
            <line
              x1={C + 92 * Math.sin(a)}
              y1={C - 92 * Math.cos(a)}
              x2={C + (RING - 16) * Math.sin(a)}
              y2={C - (RING - 16) * Math.cos(a)}
              className="dial__alidade"
            />
          );
        })()}
        {days.map((day, index) => {
          const a = angleOf(index);
          const x = C + RING * Math.sin(a);
          const y = C - RING * Math.cos(a);
          const phase = ((index + 0.6) / 29.53) % 1;
          const isToday = index === todayHijri.day - 1;
          const isShown = shown === day;
          const labelR = RING - 30;
          const label = `${digits(index + 1, lang)} ${getMonthName(todayHijri.month, lang)}: ${formatGregorian(day.gregorian, lang, true)}`;
          return (
            <g
              key={index}
              className={`dial__day${isToday ? " is-today" : ""}${isShown ? " is-shown" : ""}`}
              style={{ ["--i" as string]: index }}
              tabIndex={0}
              role="button"
              aria-label={label}
              onMouseEnter={() => setFocus(day)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(day)}
              onBlur={() => setFocus(null)}
            >
              <circle cx={x} cy={y} r={MOON + 7} className="dial__hit" />
              <circle cx={x} cy={y} r={MOON} className="dial__moon-dark" />
              <path d={moonPath(x, y, MOON, phase)} className="dial__moon-lit" />
              {isToday && <circle cx={x} cy={y} r={MOON + 5} className="dial__today-ring" />}
              <text x={C + labelR * Math.sin(a)} y={C - labelR * Math.cos(a)} className="dial__num" dominantBaseline="central" textAnchor="middle">
                {digits(index + 1, lang)}
              </text>
            </g>
          );
        })}
        <g className="dial__centre" aria-live="polite">
          <text x={C} y={C - 18} textAnchor="middle" className="dial__big">
            {digits(shown.hijri?.day ?? 1, lang)}
          </text>
          <text x={C} y={C + 26} textAnchor="middle" className="dial__month">
            {getMonthName(todayHijri.month, lang)} {digits(todayHijri.year, lang)}
          </text>
          <text x={C} y={C + 52} textAnchor="middle" className="dial__greg">
            {formatGregorian(shown.gregorian, lang)}
          </text>
        </g>
      </svg>
      <figcaption className="dial__caption">
        {t.dial.caption} <span className="dial__hint">{t.dial.hint}</span>
      </figcaption>
    </figure>
  );
}
