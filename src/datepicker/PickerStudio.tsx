import { HijriDatePicker, type HijriDatePickerChangeDetail } from "@hijricalendar/datepicker/react";
import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { Tabs } from "../components/Tabs";
import { useI18n, type Lang } from "../i18n";

type Theme = "light" | "dark";
type ValueFormat = "gregorian" | "hijri";

const CDN = "https://cdn.jsdelivr.net/npm/@hijricalendar/datepicker@1/dist/browser/hijri-datepicker.min.js";
const FIRST_DAYS = [6, 0, 1] as const;

export function PickerStudio() {
  const { t, lang } = useI18n();
  const [pickerLang, setPickerLang] = useState<Lang>(lang);
  const [theme, setTheme] = useState<Theme>("light");
  const [valueFormat, setValueFormat] = useState<ValueFormat>("gregorian");
  const [firstDay, setFirstDay] = useState<number>(6);
  const [showGregorian, setShowGregorian] = useState(true);
  const [detail, setDetail] = useState<HijriDatePickerChangeDetail | null>(null);

  const defaultFirstDay = pickerLang === "ar" ? 6 : 0;
  const attrs: [string, string | null][] = [
    ["name", "date"],
    ["lang", pickerLang],
    ["theme", theme === "light" ? null : theme],
    ["value-format", valueFormat === "gregorian" ? null : valueFormat],
    ["first-day", firstDay === defaultFirstDay ? null : String(firstDay)],
    ["hide-gregorian", showGregorian ? null : ""],
  ];
  const html = attrs
    .filter(([, v]) => v !== null)
    .map(([k, v]) => (v === "" ? k : `${k}="${v}"`))
    .join(" ");
  const props = [
    `name="date"`,
    `lang="${pickerLang}"`,
    theme === "light" ? "" : `theme="${theme}"`,
    valueFormat === "gregorian" ? "" : `valueFormat="${valueFormat}"`,
    firstDay === defaultFirstDay ? "" : `firstDayOfWeek={${firstDay}}`,
    showGregorian ? "" : "hideGregorian",
  ].filter(Boolean);

  const snippets = [
    { id: "html", label: t.datepicker.codeHtml, code: `<script src="${CDN}"></script>\n\n<hijri-date-picker ${html}></hijri-date-picker>` },
    {
      id: "react",
      label: t.datepicker.codeReact,
      code: `import { HijriDatePicker } from "@hijricalendar/datepicker/react";\n\nexport function DateField() {\n  return (\n    <HijriDatePicker\n      ${props.join("\n      ")}\n      onChange={(d) => console.log(d.value, String(d.hijri))}\n    />\n  );\n}`,
    },
  ];

  const sentValue = detail?.value ? (valueFormat === "hijri" ? String(detail.hijri) : detail.value) : null;
  const dayName = (d: number) => new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 10, 29 + d)));

  return (
    <div className="studio studio--picker">
      <div className="studio__controls">
        <div className="studio__pair">
          <fieldset className="choice">
            <legend className="field__label">{t.datepicker.language}</legend>
            <div className="segmented">
              {(["ar", "en"] as const).map((l) => (
                <label key={l} className="segmented__item" lang={l}>
                  <input type="radio" name="p-lang" checked={pickerLang === l} onChange={() => { setPickerLang(l); setFirstDay(l === "ar" ? 6 : 0); }} />
                  <span>{t.datepicker.langs[l]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="choice">
            <legend className="field__label">{t.datepicker.theme}</legend>
            <div className="segmented">
              {(["light", "dark"] as const).map((th) => (
                <label key={th} className="segmented__item">
                  <input type="radio" name="p-theme" checked={theme === th} onChange={() => setTheme(th)} />
                  <span>{t.datepicker.themes[th]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="studio__pair">
          <fieldset className="choice">
            <legend className="field__label">{t.datepicker.valueFormat}</legend>
            <div className="segmented">
              {(["gregorian", "hijri"] as const).map((f) => (
                <label key={f} className="segmented__item">
                  <input type="radio" name="p-format" checked={valueFormat === f} onChange={() => setValueFormat(f)} />
                  <span>{t.datepicker.valueFormats[f]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="choice">
            <legend className="field__label">{t.datepicker.firstDay}</legend>
            <div className="segmented">
              {FIRST_DAYS.map((d) => (
                <label key={d} className="segmented__item">
                  <input type="radio" name="p-first" checked={firstDay === d} onChange={() => setFirstDay(d)} />
                  <span>{dayName(d)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <label className="switch">
          <input type="checkbox" checked={showGregorian} onChange={(e) => setShowGregorian(e.target.checked)} />
          <span className="switch__track" aria-hidden="true" />
          <span>{t.datepicker.gregorianCells}</span>
        </label>

        <Tabs label={t.datepicker.studioTitle} items={snippets.map((s) => ({ id: s.id, label: s.label, content: <CodeBlock code={s.code} /> }))} />
      </div>

      <div className={`studio__preview studio__preview--${theme}`}>
        <HijriDatePicker
          inline
          lang={pickerLang}
          theme={theme}
          valueFormat={valueFormat}
          firstDayOfWeek={firstDay}
          hideGregorian={!showGregorian}
          onChange={setDetail}
          className="studio-picker"
        />
        <p className="studio__value">
          <span>{t.datepicker.chosen}</span>
          {sentValue ? <code dir="ltr">{`date=${sentValue}`}</code> : <span>{t.datepicker.nothing}</span>}
        </p>
      </div>
    </div>
  );
}
