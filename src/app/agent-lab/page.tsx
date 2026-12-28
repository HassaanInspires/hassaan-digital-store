import { Save } from "@/components/Session";
import { Poster } from "@/components/Shop";
import Link from "next/link";

export const metadata = {
  title: "Agent Reliability Lab | Muhammad Hassaan Khan",
};
export default function Lab() {
  return (
    <main className="pt-8 pb-16 px-6 text-zinc-950">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        <div>
          <Poster id={0} />
          <p className="mt-5">
            <Link href="/catalog">← Back to the collection</Link>
          </p>
        </div>
        <div className="space-y-5 self-center">
          <p className="text-zinc-600 font-semibold">
            By Muhammad Hassaan Khan
          </p>
          <h1 className="text-4xl sm:text-5xl tracking-tighter font-bold">
            Agent Reliability Lab
          </h1>
          <Save href="/agent-lab" />
          <p className="text-lg leading-relaxed text-zinc-600">
            When a tool times out, should your agent retry? Practice decisions
            about permissions, stale data and failed actions before they affect
            a customer.
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              12 interactive scenarios with explanations and pass conditions
            </li>
            <li>Downloadable score report and a CSV evaluation matrix</li>
            <li>
              Offline ZIP for one user. Open in a browser with JavaScript
              enabled.
            </li>
          </ul>
          <div className="flex flex-wrap gap-4 items-center">
            <a
              className="rounded-full px-5 py-3 bg-[#f6e2cb] font-semibold text-zinc-950"
              href="/agent-lab-sample.html"
            >
              Try two free cases
            </a>
            <a
              download
              href="/agent-lab-sample.html"
              className="underline underline-offset-4"
            >
              Download sample
            </a>
          </div>
          <div className="flex flex-wrap gap-3 justify-between items-center border-t border-zinc-200 pt-4">
            <strong id="purchase" className="text-xl">
              $9 USD
            </strong>
            {process.env.VERCEL_ENV === "production" ? (
              <a className="hk-pill" href="/pricing">
                Coming soon · See pricing
              </a>
            ) : (
              <Link className="hk-dark" href="/checkout/sandbox">
                Open test checkout
              </Link>
            )}
          </div>

          <p className="text-sm text-zinc-600">
            One-time personal license. Paid sales have not opened. You can try
            the sample without entering card details.{" "}
            <Link className="underline" href="/refunds">
              Refunds and support
            </Link>
          </p>
        </div>
      </div>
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
            Once sales open, download instructions will go to your checkout
            email after payment is confirmed.{" "}
            <Link href="/help">View download help</Link> if a receipt is
            missing.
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
