import { Save } from "@/components/Session";
import { readFileSync } from "node:fs";
import Checks from "./checks";
export const metadata = {
  title: "Tool Permissions Checklist · Hassaan Editions",
};
export default function Guide() {
  const steps = readFileSync("public/tool-permissions.md", "utf8")
    .split("\n")
    .filter((s) => s.startsWith("- [ ] "))
    .map((s) => s.slice(6));
  return (
    <main className="paper copy">
      <small>Free guide · Markdown</small>
      <h1>Tool Permissions Checklist</h1>
      <Save href="/checklist" />
      <p>
        Pick one action your assistant can take. Work through the checks below
        or save a blank copy for your next project.
      </p>
      <a download className="hk-dark" href="/tool-permissions.md">
        Download checklist
      </a>
      <Checks steps={steps} />
      <h2>Try it yourself</h2>
      <p>
        Ask a read-only assistant to change a price. Does it explain the missing
        permission? Check the tool history to make sure it made no changes.
      </p>
      <a href="/planner">Plan your next test</a> ·{" "}
      <a href="/catalog">Back to shop</a>
    </main>
  );
}
