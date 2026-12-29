import Link from "next/link";
import { checkoutToken, sandboxPrice, verificationKey } from "@/lib/paddle-sandbox";
import { SandboxCheckout } from "./SandboxCheckout";

export const metadata = { title: "Sandbox checkout · Hassaan Editions" };

export default function SandboxCheckoutPage() {
  return (
    <main className="paper copy">
      <Link href="/agent-lab">← Back to workbook</Link>
      <h1>Test checkout</h1>
      <p className="orderState"><strong>Sandbox only.</strong> This checkout accepts Paddle test cards. It will not charge real money or buy the full workbook.</p>
      <div className="orderBox">
        <h2>Agent Reliability Lab</h2>
        <p>One-time personal license · $9 USD base price</p>
        <p>The checkout shows the final amount, including any test tax.</p>
      </div>
      <p><Link href="/refunds">Refund Policy</Link></p>
      <p>To save the test order to your library, <Link href="/account"><b>sign in first</b></Link> and reopen checkout.</p>
      <SandboxCheckout
        token={checkoutToken}
        priceId={sandboxPrice}
        deliveryReady={Boolean(verificationKey())}
      />
    </main>
  );
}
