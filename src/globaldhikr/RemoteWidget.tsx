import { createElement, useEffect, useState } from "react";
import { GLOBAL_DHIKR_URL } from "./links";

const loading = new Map<string, Promise<void>>();

function load(src: string): Promise<void> {
  let p = loading.get(src);
  if (!p) {
    p = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.dataset.mount = "manual";
      s.onload = () => resolve();
      s.onerror = () => {
        loading.delete(src);
        reject(new Error(src));
      };
      document.head.appendChild(s);
    });
    loading.set(src, p);
  }
  return p;
}

export function RemoteWidget({
  tag,
  file,
  attrs,
  fallback,
}: {
  tag: "qibla-compass" | "zakat-calculator";
  file: string;
  attrs: Record<string, string>;
  fallback: string;
}) {
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    let live = true;
    load(`${GLOBAL_DHIKR_URL}/widgets/${file}`).then(
      () => live && setState("ready"),
      () => live && setState("failed"),
    );
    return () => {
      live = false;
    };
  }, [file]);

  if (state === "failed") return <p className="gd-widget__fallback">{fallback}</p>;
  return <div className="gd-widget">{createElement(tag, { ...attrs, key: JSON.stringify(attrs) })}</div>;
}
