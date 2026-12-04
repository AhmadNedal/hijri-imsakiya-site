import { renderToString } from "react-dom/server";
import { App } from "./App";
import type { Lang } from "./i18n";
import { PAGES, type Route } from "./router";
import { headFor, sitemap } from "./seo";

export { PAGES, headFor, sitemap };

export function render(route: Route, lang: Lang): string {
  return renderToString(<App route={route} lang={lang} />);
}
