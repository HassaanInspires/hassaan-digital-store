import Link from "next/link";
import { checkoutToken, sandboxPrice, verificationKey } from "@/lib/paddle-sandbox";
import { SandboxCheckout } from "./SandboxCheckout";

export const metadata = { title: "Sandbox checkout · Hassaan Editions" };

export default function SandboxCheckoutPage() {
  return (
    <main className="paper copy">
      <Link href="/agent-lab">← Back to workbook</Link>
      <h1>Test checkout</h1>
      <p className="orderState"><strong>Test cards only.</strong> This checkout uses Paddle’s sandbox. No real money is charged.</p>
      <section className="checkoutProduct" aria-label="Test order summary">
        <div>
          <h2>Agent Reliability Lab</h2>
          <p>One-time personal license · Test ZIP</p>
        </div>
        <strong>$9 USD</strong>
      </section>
      <p>Any test tax appears in the total. <Link href="/refunds">Refund policy</Link></p>
      <p>To save a test order to My Library, <Link href="/account?next=checkout">sign in</Link> before starting checkout.</p>
      <SandboxCheckout
        token={checkoutToken}
        priceId={sandboxPrice}
        deliveryReady={Boolean(verificationKey())}
      />
    </main>
  );
}
