import { Save } from "@/components/Session";
import { Poster } from "@/components/Shop";
import Link from "next/link";

export const metadata = {
  title: "Agent Reliability Lab · Hassaan Editions",
};
export default function Lab() {
  return (
    <main className="hk-wrap labPage">
      <Link className="storeLink" href="/catalog">← Back to shop</Link>
      <div className="labMasthead">
        <div className="labIntro">
          <p className="storeMeta">Interactive workbook</p>
          <h1>Agent Reliability Lab</h1>
          <p className="labLead">
            Practice the tough calls an AI agent makes when a tool fails,
            the information is stale, or a customer is waiting.
          </p>
          <div className="storeActions">
            <a className="hk-dark" href="/agent-lab-sample.html">Try 2 free cases</a>
            <Save href="/agent-lab" />
          </div>
          <p className="labSampleNote">Opens in your browser. No sign-in needed.</p>
        </div>
        <Poster id={0} />
      </div>
      <section className="labFacts" aria-label="Workbook details">
        <div><strong>12 practice cases</strong><span>Explanations and pass conditions</span></div>
        <div><strong>HTML + CSV</strong><span>Offline workbook and evaluation matrix</span></div>
        <div><strong>$9 USD</strong><span>One-time personal license · Coming soon</span></div>
      </section>
      <section className="labContent">
        <div className="grid md:grid-cols-2 gap-6 md:gap-12">
          <div>
            <h2>What happens in a case?</h2>
            <p>
              A customer asks for seven cups of tea. The assistant sees five in
              stock. Can it reserve five, confirm seven, or ask a question?
            </p>
            <p>
              Pick a response, see the reason, and check what should have
              changed in the order book. The lab scores your decisions. It does
              not connect to a real agent.
            </p>
          </div>
          <div>
            <h2>Inside the ZIP</h2>
            <p>
              <b>Interactive workbook</b> — twelve cases covering permissions,
              approvals, stale information, retries and recovery.
            </p>
            <p>
              <b>Evaluation matrix</b> — record how your own assistant behaves.
              Compare tool calls with the expected result.
            </p>
            <p>
              <b>Quick start</b> — unzip, open the HTML file and save a report
              after case twelve.
            </p>
          </div>
        </div>
        <h2>Before you buy</h2>
        <details>
          <summary>What do I need to run it?</summary>
          <p>
            A browser with JavaScript enabled, a ZIP extractor and a spreadsheet
            app for the optional CSV. No API key, subscription or coding is
            required. Test the free sample on your device first.
          </p>
        </details>
        <details>
          <summary>Can my team or class use one copy?</summary>
          <p>
            One purchase covers one learner on their own devices. Share the free
            sample link with a group. Read the{" "}
            <Link href="/license">license</Link> before distributing any files.
          </p>
        </details>
        <details>
          <summary>How will I receive the files?</summary>
          <p>
            The full workbook will be a digital download. You can{" "}
            <a href="/agent-lab-sample.html" download>download the free sample</a>{" "}
            today. See <Link href="/help">Download help</Link> for device instructions.
          </p>
        </details>
        <details>
          <summary>What if I’m just starting?</summary>
          <p>
            Read <Link href="/read">Seven Cups, Five Left</Link> for free. It
            introduces the examples before you try the interactive cases.
          </p>
        </details>
      </section>
    </main>
  );
}
