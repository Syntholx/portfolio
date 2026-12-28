import type { Language } from "../i118n/translations";

type Turnstile = {
  render: (node: HTMLElement, options: {
    sitekey: string;
    action: string;
    language: Language;
    size: "flexible";
    callback: (token: string) => void;
    "error-callback": () => void;
    "timeout-callback": () => void;
  }) => string;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

async function loadWidget(signal: AbortSignal) {
  if (window.turnstile) return window.turnstile;
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  await new Promise<void>((resolve, reject) => {
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Challenge unavailable"));
    signal.addEventListener("abort", () => {
      script.remove();
      reject(signal.reason);
    }, { once: true });
    document.head.append(script);
  });
  if (!window.turnstile) throw new Error("Challenge unavailable");
  return window.turnstile as Turnstile;
}

export async function verifyVisitor(node: HTMLElement, language: Language, signal: AbortSignal) {
  const config = await fetch("/api/contact", { signal, cache: "no-store" });
  if (!config.ok) throw new Error("Contact unavailable");
  const { sitekey } = await config.json();
  if (!sitekey) throw new Error("Missing site key");
  const widget = await loadWidget(signal);
  signal.throwIfAborted();
  let id: string | undefined;
  try {
    return await new Promise<string>((resolve, reject) => {
      const fail = () => reject(new Error("Verification failed"));
      signal.addEventListener("abort", fail, { once: true });
      id = widget.render(node, {
        sitekey, action: "contact", language, size: "flexible",
        callback: resolve,
        "error-callback": fail,
        "timeout-callback": fail,
      });
    });
  } finally {
    if (id !== undefined) widget.remove(id);
  }
}
