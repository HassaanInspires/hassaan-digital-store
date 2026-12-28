"use client";
import { useState, useEffect } from "react";
import Script from "next/script";
type Checkout = { url: string; test: boolean };
type LemonWindow = Window & {
  createLemonSqueezy?: () => void;
};
export function LemonBuyButton({ slug }: { slug: string }) {
  const [checkout, setCheckout] = useState<Checkout | null>(null);
  const [status, setStatus] = useState("loading");
  const [loaded, setLoaded] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const c = new AbortController();
    async function check() {
      try {
        const r = await fetch(
          "/api/checkout?slug=" + encodeURIComponent(slug),
          { cache: "no-store", signal: c.signal },
        );
        if (r.status === 404) {
          setStatus("unavailable");
          return;
        }
        if (!r.ok) throw Error();
        const payload = await r.json();
        if (!payload.url || payload.test !== true) throw Error();
        setCheckout(payload);
        setStatus("ready");
      } catch {
        if (!c.signal.aborted) setStatus("error");
      }
    }
    check();
    return () => c.abort();
  }, [slug, retry]);
  return (
    <section className="orderState" aria-live="polite">
      {status === "loading" && <p>Checking availability…</p>}
      {status === "unavailable" && (
        <>
          <strong>Coming soon · Payments are closed</strong>
          <p>No order was placed. You can try the two free cases now.</p>
          <a href="/agent-lab-sample.html">Open free sample</a>
        </>
      )}
      {status === "error" && (
        <>
          <p>We couldn’t check availability. No order was placed.</p>
          <button
            className="hk-pill"
            onClick={() => {
              setStatus("loading");
              setRetry(retry + 1);
            }}
          >
            Retry availability check
          </button>
        </>
      )}
      {checkout && (
        <>
          <Script
            src="https://app.lemonsqueezy.com/js/lemon.js"
            onReady={() => {
              (window as LemonWindow).createLemonSqueezy?.();
              setLoaded(true);
            }}
            onError={() => setStatus("failed")}
          />
          {checkout.test && (
            <p>
              <b>Test mode only.</b> Use test cards only. No charge or download.
            </p>
          )}
          <a
            className="hk-dark lemonsqueezy-button"
            href={checkout.url.split("?")[0]}
          >
            Open test checkout
          </a>
          {loaded && status !== "failed" && (
            <p>
              <a
                href={checkout.url.split("?")[0]}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in a new tab ↗
              </a>
            </p>
          )}
        </>
      )}
    </section>
  );
}
