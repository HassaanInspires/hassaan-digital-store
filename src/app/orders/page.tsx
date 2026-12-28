export default function Orders() {
  return (
    <main className="paper copy">
      <small>ORDER HISTORY</small>
      <h1>Find your downloads.</h1>
      <p>
        Only test checkout is available here. Test orders grant no downloads.
        Free materials are always available in{" "}
        <a href="/library">your library</a>.
      </p>
      <h2>Lemon Squeezy receipts</h2>
      <p>
        For existing purchases, enter your checkout email on Lemon Squeezy to
        retrieve your receipts and files.
      </p>
      <a href="https://app.lemonsqueezy.com/my-orders" className="hk-dark">
        Open Lemon Squeezy orders ↗
      </a>
      <p>
        <a href="/help">Download help</a> ·{" "}
        <a href="/contact">Contact support</a>
      </p>
    </main>
  );
}
