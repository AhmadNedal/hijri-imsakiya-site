import { Astrolabe } from "../components/Astrolabe";
import { CodeBlock } from "../components/CodeBlock";
import { Tabs } from "../components/Tabs";
import { Converter } from "../hijri/Converter";
import { MonthCalendar } from "../hijri/MonthCalendar";
import { useI18n } from "../i18n";
import { href } from "../router";

const CSHARP = `using HijriCalendar;

HijriDate hijri = HijriConverter.ToHijri(new DateTime(2026, 12, 1));
DateTime gregorian = HijriConverter.ToGregorian(new HijriDate(1446, 9, 1));

string text = HijriConverter.Format(new DateTime(2026, 12, 1), HijriFormat.ArabicLong);

var calendar = HijriCalendarProviders.WithMonthStarts(
    HijriCalendarProviders.UmmAlQura,
    [new HijriMonthStart(1447, 10, new DateOnly(2026, 3, 19))]);

HijriMonthView view = HijriConverter.GetMonthView(1446, 9, DayOfWeek.Saturday);`;

const TYPESCRIPT = `import { HijriCalendar, HijriCalendarProviders } from "@hijricalendar/core";

const hijri = HijriCalendar.toHijri("2026-12-01");
const gregorian = HijriCalendar.toGregorian({ year: 1446, month: 9, day: 1 });
const today = HijriCalendar.today({ timeZone: "Asia/Riyadh" });

const text = HijriCalendar.format("2026-12-01", { locale: "ar", includeDayName: true });

const calendar = HijriCalendarProviders.withMonthStarts("umalqura", [
  { year: 1447, month: 10, gregorianDate: "2026-03-19" },
]);
const view = HijriCalendar.getMonthView(1446, 9, { firstDayOfWeek: 6, calendar });`;

const REACT = `import { useMemo } from "react";
import { HijriCalendar } from "@hijricalendar/core";

export function HijriDateLabel({ date, locale = "ar" }: { date: string; locale?: string }) {
  const text = useMemo(
    () => HijriCalendar.format(date, { locale, includeDayName: true }),
    [date, locale],
  );
  return <time dateTime={date}>{text}</time>;
}`;

const ASPNET = `using HijriCalendar;

var builder = WebApplication.CreateBuilder(args);

var options = builder.Configuration.GetSection("HijriCalendar").Get<HijriCalendarOptions>() ?? new();
builder.Services.AddSingleton(HijriCalendarProviders.Create(options));

var app = builder.Build();
var riyadh = TimeZoneInfo.FindSystemTimeZoneById("Asia/Riyadh");

app.MapGet("/today", (IHijriCalendarProvider calendar) =>
    calendar.Format(calendar.Today(riyadh), HijriFormat.ArabicLong));

app.MapGet("/to-gregorian/{date}", (HijriDate date, IHijriCalendarProvider calendar) =>
    calendar.IsValid(date) ? Results.Ok(calendar.ToDateOnly(date)) : Results.BadRequest());

app.Run();`;

export function HijriPage() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="hero hero--page hero--hijri">
        <div className="hero__text">
          <h1 className={lang === "en" ? "display display--latin" : "display display--name"}>{t.hijri.title}</h1>
          <p className="lead">{t.hijri.lead}</p>
          <div className="install">
            <h2 className="install__title">{t.hijri.installTitle}</h2>
            <CodeBlock label=".NET" code="dotnet add package HijriCalendar" />
            <CodeBlock label="npm" code="npm install @hijricalendar/core" />
          </div>
        </div>
        <div className="hero__art">
          <Astrolabe />
        </div>
      </section>

      <section className="band" aria-labelledby="h-convert">
        <div className="band__head">
          <h2 id="h-convert" className="section-title">{t.hijri.converterTitle}</h2>
          <p className="section-lead">{t.hijri.converterLead}</p>
        </div>
        <Converter />
      </section>

      <section className="band" aria-labelledby="h-month">
        <div className="band__head">
          <h2 id="h-month" className="section-title">{t.hijri.monthTitle}</h2>
          <p className="section-lead">{t.hijri.monthLead}</p>
        </div>
        <MonthCalendar />
      </section>

      <section className="band" aria-labelledby="h-code">
        <div className="band__head">
          <h2 id="h-code" className="section-title">{t.hijri.codeTitle}</h2>
          <p className="section-lead">{t.hijri.codeLead}</p>
        </div>
        <Tabs
          label={t.hijri.codeTitle}
          items={[
            { id: "cs", label: "C#", content: <CodeBlock code={CSHARP} /> },
            { id: "ts", label: "TypeScript", content: <CodeBlock code={TYPESCRIPT} /> },
            { id: "react", label: "React", content: <CodeBlock code={REACT} /> },
            { id: "aspnet", label: "ASP.NET Core", content: <CodeBlock code={ASPNET} /> },
          ]}
        />
      </section>

      <section className="band" aria-labelledby="h-quality">
        <div className="band__head">
          <h2 id="h-quality" className="section-title">{t.hijri.qualityTitle}</h2>
        </div>
        <dl className="ledger">
          {t.hijri.quality.map((q) => (
            <div key={q.k} className="ledger__row">
              <dt dir="ltr">{q.k}</dt>
              <dd>{q.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band band--picker" aria-labelledby="h-picker">
        <div className="band__head">
          <h2 id="h-picker" className="section-title">{t.hijri.pickerTitle}</h2>
          <p className="section-lead">{t.hijri.pickerLead}</p>
        </div>
        <a className="btn btn--brass" href={href("datepicker", lang)}>{t.hijri.pickerLink}</a>
      </section>

      <section className="band band--packages" aria-labelledby="h-packages">
        <h2 id="h-packages" className="section-title">{t.hijri.packagesTitle}</h2>
        <ul className="packages">
          <li><a href="https://www.nuget.org/packages/HijriCalendar" rel="noopener">NuGet: HijriCalendar</a></li>
          <li><a href="https://www.npmjs.com/package/@hijricalendar/core" rel="noopener">npm: @hijricalendar/core</a></li>
        </ul>
      </section>
    </>
  );
}
