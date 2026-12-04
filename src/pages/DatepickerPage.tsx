import { HijriDatePicker } from "@hijricalendar/datepicker/react";
import { CodeBlock } from "../components/CodeBlock";
import { DemoForm } from "../datepicker/DemoForm";
import { PickerStudio } from "../datepicker/PickerStudio";
import { useI18n } from "../i18n";

const SCRIPT = `<script src="https://cdn.jsdelivr.net/npm/@hijricalendar/datepicker@1/dist/browser/hijri-datepicker.min.js"></script>
<hijri-date-picker name="date"></hijri-date-picker>`;

export function DatepickerPage() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="hero hero--page hero--picker">
        <div className="hero__text">
          <h1 className="display">{t.datepicker.title}</h1>
          <p className="lead">{t.datepicker.lead}</p>
          <div className="install">
            <h2 className="install__title">{t.datepicker.installTitle}</h2>
            <CodeBlock label="npm" code="npm install @hijricalendar/datepicker" />
            <CodeBlock label={t.datepicker.installScript} code={SCRIPT} />
          </div>
        </div>
        <div className="hero__art">
          <div className="picker-stage" role="presentation">
            <HijriDatePicker key={`hero-${lang}`} inline lang={lang} theme="dark" className="site-picker site-picker--hero" label={t.datepicker.heroLabel} />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="d-form">
        <div className="band__head">
          <h2 id="d-form" className="section-title">{t.datepicker.formTitle}</h2>
          <p className="section-lead">{t.datepicker.formLead}</p>
        </div>
        <DemoForm />
      </section>

      <section className="band" aria-labelledby="d-studio">
        <div className="band__head">
          <h2 id="d-studio" className="section-title">{t.datepicker.studioTitle}</h2>
          <p className="section-lead">{t.datepicker.studioLead}</p>
        </div>
        <PickerStudio />
      </section>

      <section className="band" aria-labelledby="d-features">
        <div className="band__head">
          <h2 id="d-features" className="section-title">{t.datepicker.featuresTitle}</h2>
        </div>
        <div className="groups groups--brass">
          {t.datepicker.groups.map((g) => (
            <div key={g.title} className="group">
              <h3 className="group__title">{g.title}</h3>
              <ul className="group__list">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="band band--split" aria-labelledby="d-keys">
        <div className="band__head">
          <h2 id="d-keys" className="section-title">{t.datepicker.keysTitle}</h2>
          <p className="section-lead">{t.datepicker.keysLead}</p>
        </div>
        <dl className="keys">
          {t.datepicker.keys.map((k) => (
            <div key={k.k} className="keys__row">
              <dt dir="ltr">
                {k.k.split(/\s{2}|\s(?=[←→↑↓])/).map((part) => <kbd key={part}>{part}</kbd>)}
              </dt>
              <dd>{k.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band band--packages" aria-labelledby="d-packages">
        <h2 id="d-packages" className="section-title">{t.datepicker.packagesTitle}</h2>
        <ul className="packages">
          <li><a href="https://www.npmjs.com/package/@hijricalendar/datepicker" rel="noopener">npm: @hijricalendar/datepicker</a></li>
          <li><a href="https://www.jsdelivr.com/package/npm/@hijricalendar/datepicker" rel="noopener">jsDelivr CDN</a></li>
        </ul>
      </section>
    </>
  );
}
