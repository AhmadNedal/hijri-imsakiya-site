import { Astrolabe } from "../components/Astrolabe";
import { Upcoming } from "../globaldhikr/Upcoming";
import { Converter } from "../hijri/Converter";
import { useI18n } from "../i18n";
import { ImsakiyaWidget } from "../imsakiya/ImsakiyaWidget";
import { href } from "../router";

export function Home() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="hero hero--home">
        <div className="hero__text">
          <h1 className="display">{t.home.title}</h1>
          <p className="lead">{t.home.lead}</p>
          <div className="actions">
            <a className="btn btn--brass" href={href("hijri", lang)}>{t.home.exploreHijri}</a>
            <a className="btn btn--dawn" href={href("imsakiya", lang)}>{t.home.exploreImsakiya}</a>
          </div>
        </div>
        <div className="hero__art">
          <Astrolabe />
        </div>
      </section>

      <section className="project project--hijri" aria-labelledby="p-hijri">
        <div className="project__intro">
          <h2 id="p-hijri" className="project__title" dir={lang === "en" ? "ltr" : undefined}>{t.home.hijriTitle}</h2>
          <p className="project__line">{t.home.hijriLine}</p>
          <ul className="facts">
            {t.home.hijriFacts.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a className="link" href={href("hijri", lang)}>{t.home.exploreHijri}</a>
        </div>
        <div className="project__demo">
          <h3 className="demo__title">{t.home.tryIt}</h3>
          <Converter compact />
        </div>
      </section>

      <section className="project project--imsakiya" aria-labelledby="p-imsakiya">
        <div className="project__intro">
          <h2 id="p-imsakiya" className="project__title">{t.home.imsakiyaTitle}</h2>
          <p className="project__line">{t.home.imsakiyaLine}</p>
          <ul className="facts">
            {t.home.imsakiyaFacts.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a className="link" href={href("imsakiya", lang)}>{t.home.exploreImsakiya}</a>
        </div>
        <div className="project__demo">
          <p className="demo__note">{t.home.liveBar}</p>
          <ImsakiyaWidget options={{ city: "makkah", layout: "bar", design: "royal", theme: "dark", lang }} label={t.home.imsakiyaTitle} />
        </div>
      </section>

      <section className="project project--gd" aria-labelledby="p-gd">
        <div className="project__intro">
          <h2 id="p-gd" className="project__title">{t.home.gdTitle}</h2>
          <p className="project__line">{t.home.gdLine}</p>
          <ul className="facts">
            {t.home.gdFacts.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a className="link" href={href("globaldhikr", lang)}>{t.home.exploreGd}</a>
        </div>
        <div className="project__demo">
          <p className="demo__note">{t.home.gdNext}</p>
          <Upcoming limit={4} />
        </div>
      </section>

      <section className="project project--sahaba" aria-labelledby="p-sahaba">
        <div className="project__intro">
          <h2 id="p-sahaba" className="project__title">{t.home.sahabaTitle}</h2>
          <p className="project__line">{t.home.sahabaLine}</p>
          <ul className="facts">
            {t.home.sahabaFacts.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a className="link" href={href("sahaba", lang)}>{t.home.exploreSahaba}</a>
        </div>
        <div className="project__demo">
          <a className="sahaba-shot sahaba-shot--link" href={href("sahaba", lang)}>
            <img src="/sahaba/builder.webp" width={1280} height={772} alt={t.home.sahabaShot} loading="lazy" decoding="async" />
          </a>
        </div>
      </section>

      <section className="author" aria-labelledby="contact">
        <h2 id="contact" className="author__name">{t.home.contact}</h2>
        <p className="author__links">
          <a className="link" href="https://ahmadnedal.me" rel="noopener" dir="ltr">ahmadnedal.me</a>
        </p>
      </section>
    </>
  );
}
