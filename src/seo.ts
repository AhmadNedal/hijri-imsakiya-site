import { copyFor, type Lang } from "./i18n";
import { absolute, PAGES, SITE_URL, type Route } from "./router";

export interface HeadData {
  readonly lang: Lang;
  readonly dir: "rtl" | "ltr";
  readonly title: string;
  readonly description: string;
  readonly canonical: string;
  readonly tags: string;
}

const esc = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const PACKAGES: Record<"hijri" | "datepicker" | "imsakiya", { name: string; links: string[]; languages: string[] }> = {
  hijri: {
    name: "HijriCalendar",
    links: ["https://www.nuget.org/packages/HijriCalendar", "https://www.npmjs.com/package/@hijricalendar/core"],
    languages: ["C#", "TypeScript", "JavaScript"],
  },
  datepicker: {
    name: "@hijricalendar/datepicker",
    links: ["https://www.npmjs.com/package/@hijricalendar/datepicker"],
    languages: ["TypeScript", "JavaScript"],
  },
  imsakiya: {
    name: "Imsakiya",
    links: ["https://www.npmjs.com/package/imsakiya"],
    languages: ["JavaScript"],
  },
};

function jsonLd(route: Route, lang: Lang): object[] {
  const t = copyFor(lang).seo;
  const url = absolute(route, lang);
  const inLanguage = lang === "ar" ? "ar" : "en";
  if (route === "home") {
    return [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: t.siteName,
        url,
        inLanguage,
        description: t.home.description,
      },
    ];
  }
  if (route === "notfound") return [];
  if (route === "globaldhikr") {
    return [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: copyFor(lang).nav.globaldhikr,
        description: t.globaldhikr.description,
        url: "https://globaldhikr.ahmadnedal.me/",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        inLanguage: "ar",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home_crumb, item: absolute("home", lang) },
          { "@type": "ListItem", position: 2, name: copyFor(lang).nav.globaldhikr, item: url },
        ],
      },
    ];
  }
  if (route === "sahaba") {
    return [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: copyFor(lang).nav.sahaba,
        description: t.sahaba.description,
        url: "https://aws.ahmadnedal.me/",
        image: `${SITE_URL}/sahaba/builder.webp`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        inLanguage: "ar",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home_crumb, item: absolute("home", lang) },
          { "@type": "ListItem", position: 2, name: copyFor(lang).nav.sahaba, item: url },
        ],
      },
    ];
  }
  const pkg = PACKAGES[route];
  const page = t[route];
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: pkg.name,
      description: page.description,
      url,
      programmingLanguage: pkg.languages,
      license: "https://opensource.org/licenses/MIT",
      sameAs: pkg.links,
      inLanguage,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home_crumb, item: absolute("home", lang) },
        { "@type": "ListItem", position: 2, name: copyFor(lang).nav[route], item: url },
      ],
    },
  ];
}

export function headFor(route: Route, lang: Lang): HeadData {
  const t = copyFor(lang).seo;
  const page = t[route];
  const title = page.title;
  const canonical = absolute(route, lang);
  const image = `${SITE_URL}/og-${lang}.jpg`;
  const lines: string[] = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
  ];
  if (route === "notfound") {
    lines.push(`<meta name="robots" content="noindex" />`);
  } else {
    lines.push(
      `<link rel="canonical" href="${canonical}" />`,
      `<link rel="alternate" hreflang="ar" href="${absolute(route, "ar")}" />`,
      `<link rel="alternate" hreflang="en" href="${absolute(route, "en")}" />`,
      `<link rel="alternate" hreflang="x-default" href="${absolute(route, "ar")}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(t.siteName)}" />`,
      `<meta property="og:title" content="${esc(page.title)}" />`,
      `<meta property="og:description" content="${esc(page.description)}" />`,
      `<meta property="og:url" content="${canonical}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(page.title)}" />`,
      `<meta property="og:locale" content="${lang === "ar" ? "ar_AR" : "en_US"}" />`,
      `<meta property="og:locale:alternate" content="${lang === "ar" ? "en_US" : "ar_AR"}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(page.title)}" />`,
      `<meta name="twitter:description" content="${esc(page.description)}" />`,
      `<meta name="twitter:image" content="${image}" />`,
    );
    for (const data of jsonLd(route, lang)) {
      lines.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);
    }
  }
  return { lang, dir: lang === "ar" ? "rtl" : "ltr", title, description: page.description, canonical, tags: lines.join("\n    ") };
}

export function sitemap(): string {
  const entries = PAGES.flatMap((route) =>
    (["ar", "en"] as const).map((lang) => {
      const alternates = (["ar", "en"] as const)
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(route, l)}" />`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(route, "ar")}" />`)
        .join("\n");
      return `  <url>\n    <loc>${absolute(route, lang)}</loc>\n${alternates}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}
