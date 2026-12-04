import { CodeBlock } from "../components/CodeBlock";
import { useI18n } from "../i18n";
import { MethodsTable } from "../imsakiya/MethodsTable";
import { Studio } from "../imsakiya/Studio";

const PLATFORM_CODE = [
  `<script src="https://cdn.jsdelivr.net/npm/imsakiya@1/dist/imsakiya.min.js" data-city="amman"></script>`,
  `[imsakiya city="amman" design="emerald"]`,
  `npm install imsakiya`,
];

export function ImsakiyaPage() {
  const { t } = useI18n();
  return (
    <>
      <section className="hero hero--page hero--imsakiya">
        <div className="hero__text hero__text--wide">
          <h1 className="display">{t.imsakiya.title}</h1>
          <p className="lead">{t.imsakiya.lead}</p>
        </div>
      </section>

      <section className="band band--studio" aria-labelledby="i-studio">
        <div className="band__head">
          <h2 id="i-studio" className="section-title">{t.imsakiya.studioTitle}</h2>
          <p className="section-lead">{t.imsakiya.studioLead}</p>
        </div>
        <Studio />
      </section>

      <section className="band" aria-labelledby="i-features">
        <div className="band__head">
          <h2 id="i-features" className="section-title">{t.imsakiya.featuresTitle}</h2>
        </div>
        <div className="groups">
          {t.imsakiya.groups.map((g) => (
            <div key={g.title} className="group">
              <h3 className="group__title">{g.title}</h3>
              <ul className="group__list">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="i-methods">
        <div className="band__head">
          <h2 id="i-methods" className="section-title">{t.imsakiya.methodsTitle}</h2>
          <p className="section-lead">{t.imsakiya.methodsLead}</p>
        </div>
        <MethodsTable />
      </section>

      <section className="band" aria-labelledby="i-install">
        <div className="band__head">
          <h2 id="i-install" className="section-title">{t.imsakiya.platformsTitle}</h2>
        </div>
        <div className="platforms">
          {t.imsakiya.platforms.map((p, i) => (
            <div key={p.title} className="platform">
              <h3 className="platform__title">{p.title}</h3>
              <p>{p.text}</p>
              <CodeBlock code={PLATFORM_CODE[i]!} />
            </div>
          ))}
        </div>
      </section>

      <section className="band band--split" aria-labelledby="i-seo">
        <div className="band__head">
          <h2 id="i-seo" className="section-title">{t.imsakiya.seoTitle}</h2>
          <p className="section-lead">{t.imsakiya.seoText}</p>
        </div>
        <CodeBlock code="npm run site" />
      </section>

      <section className="band band--packages" aria-labelledby="i-packages">
        <h2 id="i-packages" className="section-title">{t.imsakiya.packagesTitle}</h2>
        <ul className="packages">
          <li><a href="https://www.npmjs.com/package/imsakiya" rel="noopener">npm: imsakiya</a></li>
          <li><a href="https://www.jsdelivr.com/package/npm/imsakiya" rel="noopener">jsDelivr CDN</a></li>
        </ul>
      </section>
    </>
  );
}
