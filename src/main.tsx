import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./styles/global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { legacyHashPath, parsePath } from "./router";
import { headFor } from "./seo";

const legacy = legacyHashPath(window.location.hash);
if (legacy !== null) {
  window.location.replace(legacy);
} else {
  const { route, lang } = parsePath(window.location.pathname);
  if (import.meta.env.DEV) {
    const head = headFor(route, lang);
    document.documentElement.lang = head.lang;
    document.documentElement.dir = head.dir;
    document.title = head.title;
  }
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App route={route} lang={lang} />
    </StrictMode>,
  );
}
