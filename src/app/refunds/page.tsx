import { Policy } from "@/components/Policy";
export const metadata = { title: "Refund Policy · Hassaan Editions" };
export default function Refunds() {
  return (
    <Policy page="refunds">
      <p>
        Our paid downloads are one-time purchases. Once the files are delivered
        and accessible, we generally do not offer a refund simply because you
        changed your mind. Your rights under applicable law and the reseller’s
        purchase terms always apply.
      </p>
      <h2>Before you buy</h2>
      <p>
        Check the file formats and device requirements. You can{" "}
        <a href="/agent-lab-sample.html">try two workbook cases</a> for free
        before deciding. Free downloads carry no charge.
      </p>
      <h2>When something goes wrong</h2>
      <ul>
        <li>
          <b>Missing download or damaged file.</b> Contact us for access or a
          working replacement. If a material problem persists, you can request a
          refund.
        </li>
        <li>
          <b>Different from the description.</b> Tell us what was promised and
          what you received so we can investigate and arrange the appropriate
          remedy.
        </li>
        <li>
          <b>Duplicate or incorrect charge.</b> Use the billing support link in
          your receipt to have the payment reviewed. Do not pay again while the
          issue is unresolved.
        </li>
      </ul>
      <h2>Withdrawal and time limits</h2>
      <p>
        Depending on where you live, you may have a right to cancel without
        giving a reason. For some digital purchases, a 14-day withdrawal right
        can end when you expressly agree to immediate access, acknowledge losing
        that right and start downloading or using the content. Other countries
        provide different rights, including cancellation after delivery. A
        download alone does not remove all refund rights.
      </p>
      <p>
        For purchases through Paddle, you can also request a discretionary
        refund within 14 days of purchase. Approval is not guaranteed. This
        window does not shorten any legal deadline or limit your rights if a
        product is faulty or misdescribed. Check the{" "}
        <a href="https://www.paddle.com/legal/refund-policy">
          reseller’s refund policy
        </a>{" "}
        for the rules that apply to your country.
      </p>
      <h2>How to request a refund</h2>
      <ol>
        <li>
          For file problems, <a href="/contact">contact product support</a> with
          the product name, checkout email, order reference and a description of
          the issue. Never send a password, verification code or full card
          number.
        </li>
        <li>
          For a refund or withdrawal, use the support or transaction link in
          your receipt. For Paddle orders, you can also visit{" "}
          <a href="https://www.paddle.net/">Paddle’s buyer portal</a>. You can
          exercise a withdrawal right directly without waiting for our support
          reply.
        </li>
      </ol>
      <p>
        The reseller processes approved refunds to the original payment method
        where possible. For Paddle orders, refunds are generally processed
        within 14 days of approval. A qualifying withdrawal may have a different
        deadline. Bank posting times vary. If a purchase is fully refunded, the
        license ends and you must stop using the paid files.
      </p>
    </Policy>
  );
}
