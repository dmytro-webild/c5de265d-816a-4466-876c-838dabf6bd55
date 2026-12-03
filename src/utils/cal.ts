export type CalFunction = {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns?: Record<string, CalFunction>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalFunction & {
      ns?: Record<string, CalFunction>;
    };
  }
}

export const CAL_LINK = "mouad-el-ismaili-dvkxhh/secret";
export const CAL_NAMESPACE = "secret";

export function initCal(): void {
  if (typeof window === "undefined") return;

  (function (C: Window, A: string, L: string) {
    const p = function (a: CalFunction, ar: unknown[]) {
      a.q = a.q || [];
      a.q.push(ar);
    };
    const d = C.document;

    if (!C.Cal) {
      const calImpl = function (...args: unknown[]) {
        const cal = C.Cal as CalFunction;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const s = d.createElement("script");
          s.src = A;
          d.head.appendChild(s);
          cal.loaded = true;
        }
        if (args[0] === L) {
          const api: CalFunction = function (...apiArgs: unknown[]) {
            p(api, apiArgs);
          };
          const namespace = args[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns = cal.ns || {};
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], args);
            p(cal, ["initNamespace", namespace]);
          } else {
            p(cal, args);
          }
          return;
        }
        p(cal, args);
      } as CalFunction;

      C.Cal = calImpl;
    }
  })(window, "https://app.cal.com/embed/embed.js", "init");

  if (window.Cal) {
    window.Cal("init", CAL_NAMESPACE, { origin: "https://cal.com" });
    const nsApi = window.Cal.ns?.[CAL_NAMESPACE] || window.Cal;
    nsApi("ui", {
      theme: "dark",
      styles: { branding: { brandColor: "#000000" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }
}

export function scrollToBooking(): void {
  if (typeof window === "undefined") return;
  const el = document.getElementById("contact-arch-window");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
    window.dispatchEvent(new CustomEvent("select-booking-tab", { detail: "calendar" }));
  }
}

export function openCalModal(): void {
  scrollToBooking();
}

export function embedCalInline(elementId: string = "my-cal-inline-secret"): void {
  initCal();
  if (window.Cal) {
    const nsApi = window.Cal.ns?.[CAL_NAMESPACE] || window.Cal;
    nsApi("inline", {
      elementOrSelector: `#${elementId}`,
      calLink: CAL_LINK,
      layout: "month_view",
      config: { layout: "month_view", theme: "dark" },
    });
    nsApi("ui", {
      theme: "dark",
      styles: { branding: { brandColor: "#000000" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }
}
