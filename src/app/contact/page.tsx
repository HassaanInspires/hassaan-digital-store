export const metadata = { title: "Contact · Hassaan Editions" };
export default function Contact() {
  return (
    <main className="paper copy">
      <small>CONTACT</small>
      <h1>How can I help?</h1>
      <p>
        For help opening a file, start with <a href="/help">download help</a>.
        For a broken file, send the product name, your device and the step where
        you got stuck. Include an order reference if you have one.
      </p>
      <p>
        For a class or team license, include the number of learners and the
        product you want to use.
      </p>
      <a
        className="hk-dark break-all"
        href="mailto:support@muhammadhassaankhan.com"
      >
        support@muhammadhassaankhan.com
      </a>
      <p>Never send card details, passwords or login codes.</p>
    </main>
  );
}
