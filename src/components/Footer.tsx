import { useI18n } from "../i18n";
import { href } from "../router";
import { Mark } from "./Header";

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Mark size={36} />
          <div>
            <p className="footer__name">{t.footer.name}</p>
            <p className="footer__line">{t.footer.line} {t.footer.built}</p>
          </div>
        </div>
        <ul className="footer__links">
          <li><a href={href("hijri", lang)}>{t.nav.hijri}</a></li>
          <li><a href={href("datepicker", lang)}>{t.nav.datepicker}</a></li>
          <li><a href={href("imsakiya", lang)}>{t.nav.imsakiya}</a></li>
          <li><a href={href("globaldhikr", lang)}>{t.nav.globaldhikr}</a></li>
          <li><a href={href("sahaba", lang)}>{t.nav.sahaba}</a></li>
          <li><a href="https://ahmadnedal.me" rel="noopener">ahmadnedal.me</a></li>
        </ul>
      </div>
    </footer>
  );
}
