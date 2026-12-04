import { useI18n } from "../i18n";
import { href } from "../router";

export function NotFound() {
  const { t, lang } = useI18n();
  return (
    <section className="hero hero--page hero--notfound">
      <div className="hero__text">
        <h1 className="display">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <div className="actions">
          <a className="btn btn--brass" href={href("home", lang)}>{t.notFound.back}</a>
        </div>
      </div>
    </section>
  );
}
