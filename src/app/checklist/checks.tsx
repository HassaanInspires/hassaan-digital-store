"use client";
import { useState, useEffect, Fragment } from "react";
export default function Checks({ steps }: { steps: string[] }) {
  const [checked, set] = useState<number[]>([]);
  useEffect(() => {
    function load() {
      try {
        const saved = JSON.parse(localStorage.getItem("hkChecks") || "[]");
        if (Array.isArray(saved))
          set(steps.map((_, i) => i).filter((i) => saved.includes(i)));
      } catch {}
    }
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, [steps]);
  function save(next: number[]) {
    set(next);
    try {
      localStorage.setItem("hkChecks", JSON.stringify(next));
    } catch {}
  }
  return (
    <section>
      <div className="readerTools mt-8">
        <strong aria-live="polite">
          {checked.length} of {steps.length} complete
        </strong>
        <button className="hk-pill" onClick={() => save([])}>
          Reset
        </button>
      </div>
      <progress
        className="w-full accent-orange-700"
        value={checked.length}
        max={steps.length}
        aria-label="Checks complete"
      />
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i === 0 && <h2>Before a call</h2>}
          {i === 5 && <h2>After a call</h2>}
          <label className="check flex gap-3 items-start py-4 border-b border-stone-300">
            <input
              className="mt-1 size-5 shrink-0 accent-orange-700"
              type="checkbox"
              checked={checked.includes(i)}
              onChange={(e) =>
                save(
                  e.target.checked
                    ? [...checked, i]
                    : checked.filter((x) => x !== i),
                )
              }
            />
            {step}
          </label>
        </Fragment>
      ))}
    </section>
  );
}
