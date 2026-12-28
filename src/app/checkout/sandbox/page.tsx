import Link from "next/link";
import { notFound } from "next/navigation";
import { SandboxCheckout } from "./SandboxCheckout";

export const metadata = { title: "Sandbox checkout · Hassaan Editions" };

export default function SandboxCheckoutPage() {
  if (process.env.VERCEL_ENV === "production") notFound();

  return (
    <main className="paper copy">
      <Link href="/agent-lab">← Back to workbook</Link>
      <h1>Test checkout</h1>
      <p>Paddle sandbox. Use test card details only. No real money is charged.</p>
      <div className="orderBox">
        <h2>Agent Reliability Lab</h2>
        <p>One-time personal license · $9 USD base price</p>
        <p>The checkout shows the final amount, including any test tax.</p>
      </div>
      <p><Link href="/refunds">Refund Policy</Link></p>
      <SandboxCheckout
        token="test_0850dd358858ce250ab88424468"
        priceId="pri_01maymctr60dmw8aek4cjwsp55"
      />
    </main>
  );
}
