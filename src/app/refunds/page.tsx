import Link from "next/link";
export const metadata = {
  title: "Refunds and downloads | Muhammad Hassaan Khan",
};
export default function Refunds() {
  return (
    <main className="paper copy">
      <h1>Refunds and downloads</h1>
      <p>
        For purchases through Lemon Squeezy, check the email address you used at
        checkout for your receipt and download link. Check your spam folder
        before ordering again.
      </p>
      <h2 className="text-2xl font-semibold">Need help with an order?</h2>
      <p>
        If you were charged twice, cannot download your files, or received a
        product that differs from its description, contact us with your order
        number and a short explanation. Never send a card number, password or
        verification code.
      </p>
      <p>
        Refund requests are reviewed individually under our{" "}
        <Link className="underline" href="/terms">
          terms
        </Link>
        . You can also contact Lemon Squeezy through your receipt. Purchases on
        partner websites follow the partner’s own policies.
      </p>
      <Link href="/contact" className="hk-dark">
        Contact support
      </Link>
    </main>
  );
}
