"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { enquiryAction } from "@/lib/enquiry";

type Turnstile = {
  render(container: HTMLElement, options: {
    sitekey: string;
    action: string;
    size: "normal" | "compact";
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }): string;
  remove(id: string): void;
};

declare global {
  interface Window { turnstile?: Turnstile }
}

export function EnquiryVerification({ siteKey, onToken }: { siteKey: string; onToken(token: string): void }) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  const render = useCallback(() => {
    const { turnstile } = window;
    if (!turnstile || !container.current) {
      setFailed(true);
      return;
    }
    if (widget.current !== undefined) turnstile.remove(widget.current);
    onToken("");
    setFailed(false);
    try {
      widget.current = turnstile.render(container.current, {
        sitekey: siteKey,
        action: enquiryAction,
        size: container.current.clientWidth < 300 ? "compact" : "normal",
        callback(token) { setFailed(false); onToken(token); },
        "expired-callback"() { onToken(""); },
        "error-callback"() { onToken(""); setFailed(true); },
      });
      setReady(true);
    } catch {
      setFailed(true);
    }
  }, [siteKey, onToken]);

  useEffect(() => () => {
    if (widget.current !== undefined) window.turnstile?.remove(widget.current);
    widget.current = undefined;
  }, []);

  return (
    <div className="enquiry-verification">
      <Script id="enquiry-turnstile" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={render} onError={() => setFailed(true)} />
      <div ref={container} />
      {!ready && !failed && <p role="status">Loading verification…</p>}
      {failed && <p role="status">Verification didn’t load. {window.turnstile
        ? <button type="button" className="text-button" onClick={render}>Retry verification</button>
        : "Reload this page or use another contact option."}</p>}
    </div>
  );
}
