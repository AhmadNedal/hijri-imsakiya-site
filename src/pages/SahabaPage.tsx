import { useI18n } from "../i18n";
import { SAHABA_PAGES, SAHABA_URL } from "../sahaba/links";

export function SahabaPage() {
  const { t } = useI18n();
  const s = t.sahaba;

  return (
    <>
      <section className="hero hero--page hero--sahaba">
        <div className="hero__text hero__text--wide">
          <h1 className="display">{s.title}</h1>
          <p className="lead">{s.lead}</p>
          <div className="actions">
            <a className="btn btn--aws" href={SAHABA_URL} rel="noopener">{s.visit}</a>
            <a className="btn btn--aws-line" href={SAHABA_PAGES.builder} rel="noopener">{s.openBuilder}</a>
          </div>
        </div>
      </section>

      <section className="band" aria-label={s.shots[0].alt}>
        <figure className="sahaba-shot sahaba-shot--wide">
          <img src="/sahaba/builder.webp" width={1280} height={772} alt={s.shots[0].alt} loading="eager" decoding="async" />
          <figcaption>{s.shots[0].caption}</figcaption>
        </figure>
      </section>

      <section className="band" aria-labelledby="sahaba-features">
        <div className="band__head">
          <h2 id="sahaba-features" className="section-title">{s.featuresTitle}</h2>
        </div>
        <ul className="gd-features sahaba-features">
          {s.features.map((f) => (
            <li key={f.key}>
              <a href={SAHABA_PAGES[f.key as keyof typeof SAHABA_PAGES]} rel="noopener">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="sahaba-learn">
        <div className="band__head">
          <h2 id="sahaba-learn" className="section-title">{s.learnTitle}</h2>
          <p className="section-lead">{s.learnLead}</p>
        </div>
        <div className="sahaba-shots">
          {s.shots.slice(1).map((shot) => (
            <figure key={shot.file} className="sahaba-shot">
              <img src={`/sahaba/${shot.file}.webp`} width={1280} height={800} alt={shot.alt} loading="lazy" decoding="async" />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="sahaba-stack">
        <div className="band__head">
          <h2 id="sahaba-stack" className="section-title">{s.stackTitle}</h2>
        </div>
        <div className="groups groups--sahaba">
          {s.stack.map((group) => (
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
