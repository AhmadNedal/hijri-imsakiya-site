import type { Lang } from "./i18n";

export type Route = "home" | "hijri" | "datepicker" | "imsakiya" | "globaldhikr" | "sahaba" | "notfound";

export const PAGES: readonly Exclude<Route, "notfound">[] = ["home", "hijri", "datepicker", "imsakiya", "globaldhikr", "sahaba"];

export const SITE_URL = "https://hijri-imsakiya.ahmadnedal.me";

export function href(route: Route, lang: Lang): string {
  const base = lang === "en" ? "/en/" : "/";
  return route === "home" || route === "notfound" ? base : `${base}${route}/`;
}

export function absolute(route: Route, lang: Lang): string {
  return `${SITE_URL}${href(route, lang)}`;
}

export function parsePath(pathname: string): { route: Route; lang: Lang } {
  const parts = pathname.split("/").filter((p) => p.length > 0 && p !== "index.html");
  let lang: Lang = "ar";
  if (parts[0] === "en") {
    lang = "en";
    parts.shift();
  }
  if (parts.length === 0) return { route: "home", lang };
  const page = parts[0];
  if (parts.length === 1 && (page === "hijri" || page === "datepicker" || page === "imsakiya" || page === "globaldhikr" || page === "sahaba")) return { route: page, lang };
  return { route: "notfound", lang };
}

export function legacyHashPath(hash: string): string | null {
  const match = /^#\/(hijri|datepicker|imsakiya|globaldhikr|sahaba)?\/?$/.exec(hash);
  if (!match) return null;
  return match[1] ? `/${match[1]}/` : "/";
}
