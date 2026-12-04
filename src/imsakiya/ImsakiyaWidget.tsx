import { useEffect, useRef } from "react";
import { render, type WidgetHandle, type WidgetOptions } from "imsakiya";

export function ImsakiyaWidget({ options, label }: { options: WidgetOptions; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const handle = useRef<WidgetHandle | null>(null);
  const key = JSON.stringify(options);

  useEffect(() => {
    if (!host.current) return;
    handle.current = render(host.current, options);
    return () => {
      handle.current?.destroy();
      handle.current = null;
    };
  }, []);

  useEffect(() => {
    handle.current?.update(options);
  }, [key]);

  return <div ref={host} className="imsakiya-host" role="region" aria-label={label} />;
}
