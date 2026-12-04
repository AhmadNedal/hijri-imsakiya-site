import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { DatepickerPage } from "./pages/DatepickerPage";
import { HijriPage } from "./pages/HijriPage";
import { Home } from "./pages/Home";
import { ImsakiyaPage } from "./pages/ImsakiyaPage";
import { useRoute } from "./router";

export function App() {
  const route = useRoute();
  return (
    <div className={`app app--${route}`}>
      <Header route={route} />
      <main id="main" tabIndex={-1}>
        {route === "hijri" ? <HijriPage /> : route === "datepicker" ? <DatepickerPage /> : route === "imsakiya" ? <ImsakiyaPage /> : <Home />}
      </main>
      <Footer />
    </div>
  );
}
