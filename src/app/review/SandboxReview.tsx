"use client";
import { useSession } from "@/components/Session";
import { LemonBuyButton } from "@/components/checkout/LemonBuyButton";
export default function Review() {
  const session = useSession();
  const cart = session.ready ? session.cart.list.includes("/agent-lab") : null;
  return (
    <main className="paper copy">
      <small>ORDER REVIEW</small>
      {cart === null ? (
        <p>Loading your cart…</p>
      ) : !cart ? (
        <>
          <h1>Your cart is empty.</h1>
          <a href="/agent-lab">Explore the workbook</a>
        </>
      ) : (
        <>
          <h1>Review your test order</h1>
          <div className="orderBox">
            <h2>Agent Reliability Lab</h2>
            <p>1 personal license · ZIP with HTML, CSV and instructions</p>
            <div className="flex justify-between gap-4">
              <strong>One-time subtotal</strong>
              <strong>$9 USD</strong>
            </div>
            <p>
              Check the final currency, taxes and total in checkout. No
              subscription or shipping.
            </p>
          </div>
          <p>
            Read the <a href="/license">single-user license</a>,{" "}
            <a href="/terms">terms</a> and <a href="/refunds">refund policy</a>.
            Test orders do not include downloads or grant a license.
          </p>
          <LemonBuyButton slug="agent-reliability-lab" />
          <p>
            <a href="/agent-lab">Return to product</a> ·{" "}
            <a href="/help">Already paid?</a>
          </p>
        </>
      )}
    </main>
  );
}
