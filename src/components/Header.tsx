import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { href, type Route } from "../router";

export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mark">
      <g fill="none" stroke="currentColor" strokeWidth="3.2">
        <rect x="17" y="17" width="30" height="30" />
        <rect x="17" y="17" width="30" height="30" transform="rotate(45 32 32)" />
      </g>
      <circle cx="32" cy="32" r="5.5" fill="currentColor" />
    </svg>
  );
}

export function Header({ route }: { route: Route }) {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);

  const links: { route: Route; label: string }[] = [
    { route: "hijri", label: t.nav.hijri },
    { route: "datepicker", label: t.nav.datepicker },
    { route: "imsakiya", label: t.nav.imsakiya },
  ];

  return (
    <header className="header">
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <div className="header__inner">
        <a className="brand" href={href("home")} aria-current={route === "home" ? "page" : undefined}>
          <Mark />
          <span className="brand__name">{t.footer.name}</span>
        </a>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{t.nav.menu}</span>
          <span aria-hidden="true" className={`burger${open ? " is-open" : ""}`}>
            <span />
            <span />
          </span>
        </button>
        <nav id="main-nav" className={`nav${open ? " is-open" : ""}`} aria-label={t.nav.menu}>
          {links.map((link) => (
            <a key={link.route} href={href(link.route)} className="nav__link" aria-current={route === link.route ? "page" : undefined}>
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="nav__lang"
            lang={lang === "ar" ? "en" : "ar"}
            aria-label={t.nav.switchLangLabel}
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          >
            {t.nav.switchLang}
          </button>
        </nav>
      </div>
    </header>
  );
}
