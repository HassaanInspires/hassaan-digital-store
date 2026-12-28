export const metadata = { title: "Privacy · Hassaan Supply" };
export default function Privacy() {
  return (
    <main className="paper copy">
      <small>PRIVACY</small>
      <h1>What the store remembers</h1>
      <h2>On your device</h2>
      <p>
        Saved products, the cart, checklist progress and your last ebook chapter
        use browser storage. Clear this site’s data to remove them. Workbook
        answers stay in the current session unless you save a report to your
        device.
      </p>
      <h2>Optional accounts</h2>
      <p>
        Supabase stores your email, favorites and reading position when you sign
        in. Your browser keeps a session until you sign out. Guest favorites and
        reading progress remain separate on this device.
      </p>
      <h2>Visiting and paying</h2>
      <p>
        The hosted store uses Vercel. When configured, Supabase supplies catalog
        data and Lemon Squeezy loads at checkout. These services may receive
        network details such as your IP address when your browser connects.
      </p>
      <p>
        When checkout is enabled, enter card details only in the payment window.
        Order processing may use your name, email, product, payment status,
        order reference and total for delivery and support.
      </p>
      <h2>Getting help</h2>
      <p>
        If you email support we use your message and contact details to respond.
        Never include your payment credentials.{" "}
        <a href="/contact">Contact support</a> with privacy questions.
      </p>
    </main>
  );
}
