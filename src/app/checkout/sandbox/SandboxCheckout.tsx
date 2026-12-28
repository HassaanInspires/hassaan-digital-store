"use client";

import Script from "next/script";
import { useRef, useState } from "react";

interface PaddleCheckout {
  Initialized?: boolean;
  Environment: { set: (environment: "sandbox") => void };
  Initialize: (options: PaddleOptions & { token: string }) => void;
  Update: (options: PaddleOptions) => void;
  Checkout: {
    open: (config: {
      items: Array<{ priceId: string; quantity: number }>;
      settings: {
        displayMode: "inline";
        variant: "one-page";
        frameTarget: string;
        frameInitialHeight: string;
        frameStyle: string;
      };
    }) => void;
  };
}

type CheckoutState = "loading" | "ready" | "completed" | "failed";

interface CheckoutTotals {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

interface PaddleOptions {
  eventCallback: (event: {
    name: string;
    data?: { currency_code?: string; totals?: CheckoutTotals };
  }) => void;
}

type PaddleBrowser = Window & { Paddle?: PaddleCheckout };

export function SandboxCheckout({
  token,
  priceId,
}: {
  token: string;
  priceId: string;
}) {
  const initialized = useRef(false);
  const [state, setState] = useState<CheckoutState>("loading");

  const [summary, setSummary] = useState<{
    totals: CheckoutTotals;
    currency: string;
  }>();

  function openCheckout() {
    if (initialized.current) return;

    const paddle = (window as PaddleBrowser).Paddle;
    if (!paddle || !token.startsWith("test_")) {
      setState("failed");
      return;
    }

    const eventCallback: PaddleOptions["eventCallback"] = ({ name, data }) => {
      if (
        data?.totals &&
        data.currency_code &&
        /^[A-Z]{3}$/.test(data.currency_code) &&
        Object.values(data.totals).every(Number.isFinite)
      ) {
        setSummary({ totals: data.totals, currency: data.currency_code });
      }
      if (name === "checkout.loaded") setState("ready");
      if (name === "checkout.completed") setState("completed");
      if (name === "checkout.error") setState("failed");
    };

    try {
      paddle.Environment.set("sandbox");
      if (paddle.Initialized) {
        paddle.Update({ eventCallback });
      } else {
        paddle.Initialize({ token, eventCallback });
      }
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        settings: {
          displayMode: "inline",
          variant: "one-page",
          frameTarget: "paddle-sandbox-frame",
          frameInitialHeight: "520",
          frameStyle: "width: 100%; min-width: 286px; border: 0;",
        },
      });
      initialized.current = true;
    } catch {
      setState("failed");
    }
  }

  function money(value: number) {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: summary?.currency ?? "USD",
      currencyDisplay: "code",
    }).format(value);
  }

  return (
    <>
      <Script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        onReady={openCheckout}
        onError={() => setState("failed")}
      />
      <div role="status">
        {state === "loading" && <p>Loading the Paddle test form…</p>}
        {state === "failed" && (
          <p>The test form could not open. Reload the page to try again.</p>
        )}
        {state === "completed" && (
          <p>
            Paddle reported a completed test checkout. This preview does not
            grant paid file access.
          </p>
        )}
      </div>
      {summary && (
        <dl aria-label="Checkout totals" className="orderBox grid grid-cols-2 gap-2">
          <dt>Subtotal</dt><dd>{money(summary.totals.subtotal)}</dd>
          {summary.totals.discount > 0 && (
            <><dt>Discount</dt><dd>{money(summary.totals.discount)}</dd></>
          )}
          <dt>Tax</dt><dd>{money(summary.totals.tax)}</dd>
          <dt>Total</dt><dd><strong>{money(summary.totals.total)}</strong></dd>
        </dl>
      )}
      <div className="paddle-sandbox-frame relative -mx-2 sm:mx-0" />
    </>
  );
}
