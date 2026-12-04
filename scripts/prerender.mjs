import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const server = join(root, "dist-server");
const { PAGES, headFor, render, sitemap } = await import(pathToFileURL(join(server, "entry-server.js")).href);

const template = readFileSync(join(dist, "index.html"), "utf8");
const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT) || !template.includes("</head>") || !/<title>[^<]*<\/title>/.test(template)) {
  throw new Error("dist/index.html does not have the expected <title>, </head> and root element.");
}

function page(route, lang) {
  const head = headFor(route, lang);
  return template
    .replace('<html lang="ar" dir="rtl">', `<html lang="${head.lang}" dir="${head.dir}">`)
    .replace(/\s*<title>[^<]*<\/title>/, "")
    .replace("</head>", () => `  ${head.tags}\n  </head>`)
    .replace(ROOT, () => `<div id="root">${render(route, lang)}</div>`);
}

function write(path, html) {
  const file = join(dist, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  return file;
}

let count = 0;
for (const lang of ["ar", "en"]) {
  for (const route of PAGES) {
    const path = (lang === "en" ? "en/" : "") + (route === "home" ? "" : `${route}/`);
    write(path, page(route, lang));
    count++;
  }
}
writeFileSync(join(dist, "404.html"), page("notfound", "ar"));
writeFileSync(join(dist, "sitemap.xml"), sitemap());
rmSync(server, { recursive: true, force: true });
console.log(`prerendered ${count} pages, 404.html and sitemap.xml`);
