import { CITIES, DESIGNS, LAYOUTS, REGIONS, type Design, type Layout, type WidgetOptions } from "imsakiya";
import { useMemo, useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { Tabs } from "../components/Tabs";
import { useI18n, type Lang } from "../i18n";
import { ImsakiyaWidget } from "./ImsakiyaWidget";

type Theme = "light" | "dark" | "auto";

const SWATCH: Record<Design, string> = {
  royal: "linear-gradient(135deg,#0a1235,#1a2a6c 60%,#c9a24a)",
  emerald: "linear-gradient(135deg,#05261c,#0d5a41 60%,#c9a43a)",
  desert: "linear-gradient(135deg,#6e3418,#b4642d 60%,#e9bd73)",
  midnight: "linear-gradient(160deg,#0f0c29,#302b63 60%,#f3c76a)",
  minimal: "linear-gradient(135deg,#ffffff,#e8e8ec 60%,#111827)",
};

const CDN = "https://cdn.jsdelivr.net/npm/imsakiya@1/dist/imsakiya.min.js";

function attrs(o: { city: string; design: Design; layout: Layout; theme: Theme; lang: Lang }, prefix: string): string {
  const parts = [`${prefix}city="${o.city}"`];
  if (o.design !== "royal") parts.push(`${prefix}design="${o.design}"`);
  if (o.layout !== "full") parts.push(`${prefix}layout="${o.layout}"`);
  if (o.theme !== "light") parts.push(`${prefix}theme="${o.theme}"`);
  if (o.lang !== "ar") parts.push(`${prefix}lang="${o.lang}"`);
  return parts.join(" ");
}

export function Studio() {
  const { t, lang } = useI18n();
  const [city, setCity] = useState("amman");
  const [design, setDesign] = useState<Design>("royal");
  const [layout, setLayout] = useState<Layout>("full");
  const [theme, setTheme] = useState<Theme>("dark");
  const [widgetLang, setWidgetLang] = useState<Lang>(lang);

  const options: WidgetOptions = useMemo(
    () => ({ city, design, layout, theme, lang: widgetLang, picker: true, share: true, calendar: true }),
    [city, design, layout, theme, widgetLang],
  );
  const o = { city, design, layout, theme, lang: widgetLang };
  const reactOptions = [`city: '${city}'`, `design: '${design}'`, layout !== "full" ? `layout: '${layout}'` : "", theme !== "light" ? `theme: '${theme}'` : "", widgetLang !== "ar" ? `lang: '${widgetLang}'` : ""]
    .filter(Boolean)
    .join(", ");

  const snippets = [
    { id: "script", label: t.imsakiya.snippetScript, code: `<script src="${CDN}" ${attrs(o, "data-")}></script>` },
    { id: "element", label: t.imsakiya.snippetElement, code: `<script src="${CDN}" defer></script>\n\n<imsakiya-widget ${attrs(o, "")}></imsakiya-widget>` },
    {
      id: "react",
      label: t.imsakiya.snippetReact,
      code: `'use client';\nimport { useEffect, useRef } from 'react';\nimport { render } from 'imsakiya';\n\nexport default function Imsakiya() {\n  const ref = useRef(null);\n  useEffect(() => {\n    const w = render(ref.current, { ${reactOptions} });\n    return () => w && w.destroy();\n  }, []);\n  return <div ref={ref} />;\n}`,
    },
  ];

  return (
    <div className={`studio studio--${layout}`}>
      <div className="studio__controls">
        <label className="field">
          <span className="field__label">{t.imsakiya.city}</span>
          <select className="field__control" value={city} onChange={(e) => setCity(e.target.value)}>
            {REGIONS.map((region) => (
              <optgroup key={region.en} label={lang === "ar" ? region.ar : region.en}>
                {region.cities.map((key) => (
                  <option key={key} value={key}>
                    {CITIES[key]![lang === "ar" ? 0 : 1]}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>

        <fieldset className="choice">
          <legend className="field__label">{t.imsakiya.design}</legend>
          <div className="swatches">
            {DESIGNS.map((d) => (
              <label key={d} className="swatch-option">
                <input type="radio" name="design" value={d} checked={design === d} onChange={() => setDesign(d)} />
                <span className="swatch-option__chip" style={{ background: SWATCH[d] }} aria-hidden="true" />
                <span className="swatch-option__name">{t.imsakiya.designs[d]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="choice">
          <legend className="field__label">{t.imsakiya.layout}</legend>
          <div className="segmented">
            {LAYOUTS.map((l) => (
              <label key={l} className="segmented__item">
                <input type="radio" name="layout" value={l} checked={layout === l} onChange={() => setLayout(l)} />
                <span>{t.imsakiya.layouts[l]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="studio__pair">
          <fieldset className="choice">
            <legend className="field__label">{t.imsakiya.theme}</legend>
            <div className="segmented">
              {(["light", "dark", "auto"] as const).map((th) => (
                <label key={th} className="segmented__item">
                  <input type="radio" name="theme" value={th} checked={theme === th} onChange={() => setTheme(th)} disabled={design === "midnight"} />
                  <span>{t.imsakiya.themes[th]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="choice">
            <legend className="field__label">{t.imsakiya.language}</legend>
            <div className="segmented">
              {(["ar", "en"] as const).map((l) => (
                <label key={l} className="segmented__item" lang={l}>
                  <input type="radio" name="wlang" value={l} checked={widgetLang === l} onChange={() => setWidgetLang(l)} />
                  <span>{t.imsakiya.langs[l]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <Tabs label={t.imsakiya.studioTitle} items={snippets.map((s) => ({ id: s.id, label: s.label, content: <CodeBlock code={s.code} /> }))} />
      </div>

      <div className="studio__preview">
        <ImsakiyaWidget options={options} label={t.imsakiya.studioTitle} />
      </div>
    </div>
  );
}
