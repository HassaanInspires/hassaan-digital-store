import { SandboxOrders } from "@/components/SandboxOrders";
export const metadata = { title: "Orders and downloads · Hassaan Editions" };
export default function Orders() {
  return (
    <main className="paper copy">
      <small>ORDERS &amp; DOWNLOADS</small>
      <h1>Orders and downloads</h1>
      <p>
        Paid sales are closed. Use this page to find or recover a Paddle test order.
      </p>
      <a className="hk-dark" href="/library">
        Open my library →
      </a>
      <h2>My sandbox orders</h2>
      <p>
        Paddle sends billing receipts. Use this page or My Library to open a
        saved test purchase. <a href="/help#receipt-and-download">Receipt and download help</a>
      </p>
      <SandboxOrders />
      <h2>Need help?</h2>
      <p>
        Read the <a href="/help#receipt-and-download">download guide</a> or{" "}
        <a href="/contact">contact support</a> with your checkout email and order reference.
        Paddle can help with the billing receipt or refund. Store support can help you open the file.
      </p>
    </main>
  );
}
