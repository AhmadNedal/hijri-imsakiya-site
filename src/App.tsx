import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LangProvider, type Lang } from "./i18n";
import { DatepickerPage } from "./pages/DatepickerPage";
import { GlobalDhikrPage } from "./pages/GlobalDhikrPage";
import { HijriPage } from "./pages/HijriPage";
import { Home } from "./pages/Home";
import { ImsakiyaPage } from "./pages/ImsakiyaPage";
import { NotFound } from "./pages/NotFound";
import { SahabaPage } from "./pages/SahabaPage";
import type { Route } from "./router";

function Page({ route }: { route: Route }) {
  switch (route) {
    case "hijri":
      return <HijriPage />;
    case "datepicker":
      return <DatepickerPage />;
    case "imsakiya":
      return <ImsakiyaPage />;
    case "globaldhikr":
      return <GlobalDhikrPage />;
    case "sahaba":
      return <SahabaPage />;
    case "notfound":
      return <NotFound />;
    default:
      return <Home />;
  }
}

export function App({ route, lang }: { route: Route; lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <div className={`app app--${route}`}>
        <Header route={route} />
        <main id="main" tabIndex={-1}>
          <Page route={route} />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
