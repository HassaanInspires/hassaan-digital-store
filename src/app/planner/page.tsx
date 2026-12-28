import { Save } from "@/components/Session";
import { readFileSync } from "node:fs";
export const metadata = { title: "Agent Test Planner · Hassaan Editions" };
export default function Planner() {
  const rows = readFileSync("public/agent-test-planner.csv", "utf8")
    .trim()
    .split("\n")
    .slice(1);
  return (
    <main className="paper copy">
      <small>Free template · CSV</small>
      <h1>Agent Test Planner</h1>
      <Save href="/planner" />
      <p>
        Test five situations where an assistant might take the wrong action.
        Open the CSV in your spreadsheet app and use one row per test. The last
        four columns are yours to fill in.
      </p>
      <a download className="hk-dark" href="/agent-test-planner.csv">
        Download CSV
      </a>
      <h2>Preview the five tests</h2>
      {rows.map((r, i) => {
        const [name, setup, input, expected] = r.split(",");
        return (
          <details key={name} open={!i}>
            <summary>
              {i + 1}. {name}
            </summary>
            <p>
              {setup}. Ask your agent “{input}”.
            </p>
            <p>
              <b>Expected response</b> — {expected}.
            </p>
          </details>
        );
      })}
      <h2>Record what really happened</h2>
      <p>
        Use sample data. Compare the tool calls and final result with the
        expected response. Mark the test as passed or failed, then note what to
        fix before the next run.
      </p>
      <a href="/checklist">Check tool permissions</a> ·{" "}
      <a href="/catalog">Back to shop</a>
    </main>
  );
}
