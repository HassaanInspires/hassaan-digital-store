import { SandboxOrders } from "@/components/SandboxOrders";
export const metadata = { title: "Orders and downloads · Hassaan Editions" };
export default function Orders() {
  return (
    <main className="paper copy">
      <small>ORDERS &amp; DOWNLOADS</small>
      <h1>Find your files</h1>
      <p>
        Paid orders are not open yet. Your free ebook, checklist and planner are
        available without a purchase.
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
        Read the <a href="/help">download guide</a> or{" "}
        <a href="/contact">contact support</a> if a file is missing or won’t
        open.
      </p>
    </main>
  );
}
