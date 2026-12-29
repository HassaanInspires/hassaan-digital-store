"use client";

import Script from "next/script";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRef, useState } from "react";

interface PaddleCheckout {
  Initialized?: boolean;
  Environment: { set: (environment: "sandbox") => void };
  Initialize: (options: PaddleOptions & { token: string }) => void;
  Update: (options: PaddleOptions) => void;
  Checkout: {
    open: (config: {
      items: Array<{ priceId: string; quantity: number }>;
      customData?: { editions_checkout: string };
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
    data?: { currency_code?: string; totals?: CheckoutTotals; transaction_id?: string };
  }) => void;
}

type PaddleBrowser = Window & { Paddle?: PaddleCheckout };

export function SandboxCheckout({
  token,
  priceId,
  deliveryReady,
}: {
  token: string;
  priceId: string;
  deliveryReady: boolean;
}) {
  const initialized = useRef(false);
  const [state, setState] = useState<CheckoutState>("loading");

  const [summary, setSummary] = useState<{
    totals: CheckoutTotals;
    currency: string;
  }>();

  const [transactionId, setTransactionId] = useState<string>();
  const [downloadMessage, setDownloadMessage] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [savedToLibrary, setSavedToLibrary] = useState(false);

  async function saveOrder(transaction: string) {
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return;
      const response = await fetch("/api/sandbox/account", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + data.session.access_token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ transaction }),
      });
      if (response.ok) setSavedToLibrary(true);
    } catch {
      // The verified buyer can reopen the order through the library.
    }
  }

  async function download() {
    if (!transactionId || downloading) return;
    setDownloading(true);
    setDownloadMessage("");
    try {
      const { data } = await supabase.auth.getSession();
      const response = await fetch(
        "/api/sandbox/download?transaction=" + encodeURIComponent(transactionId),
        {
          headers: data.session
            ? { Authorization: "Bearer " + data.session.access_token }
            : undefined,
        },
      );
      if (!response.ok) {
        setDownloadMessage(response.status === 409
          ? "Paddle is still confirming the test payment. Try again in a few seconds."
          : "We could not verify this download. Check that your payment completed in this browser.");
        return;
      }
      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "Agent-Reliability-Lab-Sandbox.zip";
      link.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setDownloadMessage("Your test ZIP is ready.");
    } catch {
      setDownloadMessage("The download could not start. Check your connection and try again.");
    } finally {
      setDownloading(false);
    }
  }

  async function openCheckout() {
    if (initialized.current) return;
    initialized.current = true;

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
      if (name === "checkout.completed") {
        if (data?.transaction_id?.match(/^txn_[a-z0-9]{26}$/)) {
          setTransactionId(data.transaction_id);
          if (deliveryReady) void saveOrder(data.transaction_id);
          try { sessionStorage.setItem("editions-test-order", data.transaction_id); } catch {}
        }
        setState("completed");
      }
      if (name === "checkout.error") setState("failed");
    };

    try {
      if (deliveryReady) {
        try {
          const previousOrder = sessionStorage.getItem("editions-test-order");
          if (previousOrder && /^txn_[a-z0-9]{26}$/.test(previousOrder)) {
            setTransactionId(previousOrder);
            setState("completed");
            return;
          }
        } catch {}
      }
      let customData: { editions_checkout: string } | undefined;
      if (deliveryReady) {
        const { data } = await supabase.auth.getSession();
        const session = await fetch("/api/sandbox/session", {
          method: "POST",
          headers: data.session
            ? { Authorization: "Bearer " + data.session.access_token }
            : undefined,
        });
        if (!session.ok) throw new Error("Cannot start sandbox session");
        const { checkout } = await session.json();
        if (typeof checkout !== "string") throw new Error("Missing checkout session");
        customData = { editions_checkout: checkout };
      }
      paddle.Environment.set("sandbox");
      if (paddle.Initialized) {
        paddle.Update({ eventCallback });
      } else {
        paddle.Initialize({ token, eventCallback });
      }
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customData,
        settings: {
          displayMode: "inline",
          variant: "one-page",
          frameTarget: "paddle-sandbox-frame",
          frameInitialHeight: "520",
          frameStyle: "width: 100%; min-width: 286px; border: 0;",
        },
      });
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
        onReady={() => { void openCheckout(); }}
        onError={() => setState("failed")}
      />
      <div role="status">
        {state === "loading" && <p>Loading the Paddle test form…</p>}
        {state === "failed" && (
          <p>The test form could not open. Reload the page to try again.</p>
        )}
        {state === "completed" && (
          <section className="orderBox">
            <p className="storeMeta">Sandbox order</p>
            <h2>Test checkout complete</h2>
            {deliveryReady && transactionId ? (
              <>
                <h3>Download your sample</h3>
                <p>We verify the test payment when you request the ZIP.</p>
                <button className="hk-dark" type="button" onClick={download} disabled={downloading}>
                  {downloading ? "Verifying…" : "Download test ZIP"}
                </button>
                <p role="status">{downloadMessage}</p>
              </>
            ) : (
              <p>Download delivery is unavailable in this environment. The workbook page still has a free sample.</p>
            )}
            <h3>Find your receipt and order</h3>
            <p>Paddle emails the billing receipt. {savedToLibrary
              ? "Your test order was saved to My Library."
              : "Keep your transaction reference to find this test order later with the same checkout email."}</p>
            {transactionId && <p>Transaction reference <code className="break-all">{transactionId}</code></p>}
            <nav aria-label="After test checkout" className="storeActions mt-4">
              <Link className="hk-pill" href={transactionId && !savedToLibrary ? "/orders?order=" + transactionId : "/library#test-purchases"}>
                {savedToLibrary ? "Open My Library" : "Find my order"}
              </Link>
              <Link href="/help#receipt-and-download">Receipt and download help</Link>
            </nav>
            <button className="hk-pill" type="button" onClick={() => {
              try { sessionStorage.removeItem("editions-test-order"); } catch {}
              window.location.reload();
            }}>Start another test</button>
          </section>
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
      <div className="paddle-sandbox-frame relative -mx-2 sm:mx-0" hidden={state === "completed"} />
    </>
  );
}
