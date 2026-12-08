import { CodeBlock } from "../components/CodeBlock";
import { Upcoming } from "../globaldhikr/Upcoming";
import { GD_PAGES, GLOBAL_DHIKR_URL } from "../globaldhikr/links";
import { RemoteWidget } from "../globaldhikr/RemoteWidget";
import { useI18n } from "../i18n";

const ICS = `${GLOBAL_DHIKR_URL}/api/occasions.ics`;

export function GlobalDhikrPage() {
  const { t, lang } = useI18n();
  const g = t.globaldhikr;
  const ics = lang === "en" ? `${ICS}?lang=en` : ICS;
  const webcal = ics.replace(/^https:/, "webcal:");
  const fetchCode = `const res = await fetch("${GLOBAL_DHIKR_URL}/api/occasions/next?limit=3");
const { today, occasions } = await res.json();
console.log(today.text.${lang}, occasions[0].name.${lang}, occasions[0].daysLeft);`;

  return (
    <>
      <section className="hero hero--page hero--gd">
        <div className="hero__text hero__text--wide">
          <h1 className="display">{g.title}</h1>
          <p className="lead">{g.lead}</p>
          <div className="actions">
            <a className="btn btn--sage" href={GLOBAL_DHIKR_URL} rel="noopener">{g.visit}</a>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="gd-features">
        <div className="band__head">
          <h2 id="gd-features" className="section-title">{g.featuresTitle}</h2>
        </div>
        <ul className="gd-features">
          {g.features.map((f) => (
            <li key={f.key}>
              <a href={GD_PAGES[f.key as keyof typeof GD_PAGES]} rel="noopener">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band--split" aria-labelledby="gd-occasions">
        <div className="band__head">
          <h2 id="gd-occasions" className="section-title">{g.occasionsTitle}</h2>
          <p className="section-lead">{g.occasionsLead}</p>
          <div className="actions">
            <a className="btn btn--sage" href={webcal}>{g.subscribe}</a>
            <a className="btn btn--line" href={`https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcal)}`} rel="noopener">{g.google}</a>
          </div>
        </div>
        <Upcoming limit={6} />
      </section>

      <section className="band band--split" aria-labelledby="gd-api">
        <div className="band__head">
          <h2 id="gd-api" className="section-title">{g.apiTitle}</h2>
          <p className="section-lead">{g.apiLead}</p>
        </div>
        <div className="gd-api">
          <dl className="gd-endpoints">
            {g.endpoints.map((e) => (
              <div key={e.path}>
                <dt dir="ltr">
                  <a href={`${GLOBAL_DHIKR_URL}${e.path}`} rel="noopener">GET {e.path}</a>
                </dt>
                <dd>{e.text}</dd>
              </div>
            ))}
          </dl>
          <CodeBlock code={fetchCode} label="JavaScript" />
        </div>
      </section>

      <section className="band band--split" aria-labelledby="gd-qibla">
        <div className="band__head">
          <h2 id="gd-qibla" className="section-title">{g.qiblaTitle}</h2>
          <p className="section-lead">{g.qiblaLead}</p>
          <p className="gd-embed-label">{g.embedLabel}</p>
          <CodeBlock code={`<script src="${GLOBAL_DHIKR_URL}/widgets/qibla.js" data-lang="${lang}"></script>`} label="HTML" />
        </div>
        <RemoteWidget tag="qibla-compass" file="qibla.js" attrs={{ lang, theme: "dark", className: "gd-qibla" }} fallback={g.fallback} />
      </section>

      <section className="band band--split" aria-labelledby="gd-zakat">
        <div className="band__head">
          <h2 id="gd-zakat" className="section-title">{g.zakatTitle}</h2>
          <p className="section-lead">{g.zakatLead}</p>
          <p className="gd-embed-label">{g.embedLabel}</p>
          <CodeBlock code={`<script src="${GLOBAL_DHIKR_URL}/widgets/zakat.js" data-lang="${lang}" data-currency="SAR"></script>`} label="HTML" />
        </div>
        <RemoteWidget tag="zakat-calculator" file="zakat.js" attrs={{ lang, theme: "dark", currency: "SAR", className: "gd-zakat" }} fallback={g.fallback} />
      </section>

      <section className="band" aria-labelledby="gd-stack">
        <div className="band__head">
          <h2 id="gd-stack" className="section-title">{g.stackTitle}</h2>
        </div>
        <div className="groups groups--gd">
          {g.stack.map((group) => (
            <div key={group.title} className="group">
              <h3 className="group__title">{group.title}</h3>
              <ul className="group__list">
                {group.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
