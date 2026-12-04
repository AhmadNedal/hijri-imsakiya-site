import { useEffect, useState } from "react";

export type Route = "home" | "hijri" | "datepicker" | "imsakiya";

function parse(hash: string): Route {
  const path = hash.replace(/^#\/?/, "").split(/[?#]/)[0];
  return path === "hijri" || path === "datepicker" || path === "imsakiya" ? path : "home";
}

export function href(route: Route): string {
  return route === "home" ? "#/" : `#/${route}`;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
