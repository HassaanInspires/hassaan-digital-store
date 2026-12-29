export const metadata = { title: "Download help · Hassaan Editions" };
export default function Help() {
  return (
    <main className="paper copy">
      <small>DOWNLOAD HELP</small>
      <h1>Find and open your files.</h1>
      <p>
        Start with the <a href="/read">free ebook</a> or{" "}
        <a href="/agent-lab-sample.html">sample workbook</a>. Neither requires
        an account.
      </p>
      <h2>Free downloads</h2>
      <p>
        On the <a href="/read">ebook page</a>, select Download PDF. For the{" "}
        <a href="/planner">planner</a>, open the CSV in a spreadsheet. The{" "}
        <a href="/checklist">checklist</a> works online or as a Markdown file in
        a text editor.
      </p>
      <h2>Workbook preview</h2>
      <p>
        Paid checkout is closed. You can complete two sample cases in a browser
        with JavaScript enabled. If your phone only shows a static preview, open
        the sample in your browser instead of a file manager.
      </p>
      <h2 id="receipt-and-download">Test receipts and downloads</h2>
      <p>
        <strong>Billing receipt.</strong> Check for the receipt from Paddle
        after the test payment. It confirms the transaction.
      </p>
      <p>
        <strong>Workbook ZIP.</strong> In the same checkout tab, select{" "}
        <strong>Download test ZIP</strong> under <strong>Test checkout complete</strong>.
        Sign in with the email used at checkout to access your saved order in{" "}
        <a href="/library">My Library</a>. If it is missing, open{" "}
        <a href="/orders">Orders and downloads</a> and choose <strong>Find a test order</strong>.
        A valid saved order can be downloaded again without contacting support.
      </p>
      <h2>How the full workbook works</h2>
      <ol>
        <li>Save the ZIP to your device and extract all files.</li>
        <li>
          Open Agent-Reliability-Lab.html in a browser with JavaScript enabled.
          On a phone, try the free sample first. Some file managers only show a
          static preview.
        </li>
        <li>
          After case 12, choose Save report before closing the page. Progress in
          the workbook resets on reload.
        </li>
        <li>
          Open Evaluation-matrix.csv in your spreadsheet app to record your own
          tests.
        </li>
      </ol>
      <h2>Still stuck?</h2>
      <p>
        <a href="/contact">Contact support</a> with your order reference and
        what happened. Never send a password, card details or a verification
        code. See <a href="/refunds">refunds</a> for duplicate charges and file
        problems.
      </p>
    </main>
  );
}
