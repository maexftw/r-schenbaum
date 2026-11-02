import { useEffect, useRef } from "react";

// Sitekey kommt aus VITE_TURNSTILE_SITEKEY; Fallback ist Cloudflares Test-Sitekey (lokal).
const SITEKEY: string = import.meta.env.VITE_TURNSTILE_SITEKEY || "1x00000000000000000000AA";
const SCRIPT_BASE = "https://challenges.cloudflare.com/turnstile/v0/api.js";

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function loadScript() {
  if (document.querySelector(`script[src^="${SCRIPT_BASE}"]`)) return;
  const s = document.createElement("script");
  s.src = `${SCRIPT_BASE}?render=explicit`;
  s.async = true;
  s.defer = true;
  document.head.appendChild(s);
}

interface TurnstileProps {
  onToken: (token: string | null) => void;
  /** Ändert sich der Wert, wird das Widget zurückgesetzt (neues Token nötig). */
  resetKey: number;
}

export function Turnstile({ onToken, resetKey }: TurnstileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const callback = useRef(onToken);
  callback.current = onToken;

  useEffect(() => {
    loadScript();
    let timer: number | undefined;
    let tries = 0;
    const tryRender = () => {
      const api = window.turnstile;
      if (api && ref.current) {
        widgetId.current = api.render(ref.current, {
          sitekey: SITEKEY,
          appearance: "interaction-only",
          callback: (token: string) => callback.current(token),
          "error-callback": () => callback.current(null),
          "expired-callback": () => callback.current(null),
        });
        return;
      }
      tries += 1;
      if (tries < 100) timer = window.setTimeout(tryRender, 100);
    };
    tryRender();
    return () => {
      window.clearTimeout(timer);
      const api = window.turnstile;
      if (api && widgetId.current) api.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  useEffect(() => {
    if (resetKey === 0) return;
    const api = window.turnstile;
    if (api && widgetId.current) api.reset(widgetId.current);
    callback.current(null);
  }, [resetKey]);

  return <div ref={ref} />;
}
