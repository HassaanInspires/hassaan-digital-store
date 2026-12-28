"use client";
import { Save, useSession } from "@/components/Session";
import chapters from "@/lib/chapters.json";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, Download, Type } from "lucide-react";
export default function Reader() {
  const { idx, turn: save, user } = useSession();
  const [large, setLarge] = useState(false);
  useEffect(() => {
    function load() {
      try {
        setLarge(localStorage.getItem("hkLarge") === "yes");
      } catch {}
    }
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);
  function resize() {
    setLarge(!large);
    try {
      localStorage.setItem("hkLarge", large ? "no" : "yes");
    } catch {}
  }
  const heading = useRef<HTMLHeadingElement>(null);
  const [tag, title, a, b, h, q, d] = chapters[idx];
  function turn(n: number) {
    save(n);
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  return (
    <main className="paper">
      <nav className="readerBar" aria-label="Reading tools">
        <a href="/catalog">
          <ArrowLeft size={17} />
          Back to shop
        </a>
        <a href="/Seven-Cups.pdf" download>
          <Download size={17} />
          Download PDF
        </a>
        <button aria-pressed={large} onClick={resize}>
          <Type size={17} />
          {large ? "Standard text" : "Larger text"}
        </button>
        <Save href="/read" />
      </nav>
      <div className="readingHead">
        <p>FREE EBOOK · MUHAMMAD HASSAAN KHAN</p>
        <h1>Seven Cups, Five Left</h1>
        <select
          value={idx}
          onChange={(e) => turn(Number(e.target.value))}
          aria-label="Chapter"
        >
          {chapters.map((ch, i) => (
            <option key={i} value={i}>
              {i + 1} / {chapters.length} · {ch[0]}
            </option>
          ))}
        </select>
        <progress
          aria-label="Lesson position"
          max={chapters.length}
          value={idx + 1}
          className="w-full h-2 mt-5 accent-orange-700"
        />
      </div>
      <article
        style={{ fontSize: large ? "1.4rem" : "1.12rem" }}
        className="proseBook"
        aria-live="polite"
      >
        <small>
          {tag} · Lesson {idx + 1} of {chapters.length}
        </small>
        <h2 ref={heading} tabIndex={-1}>
          {title}
        </h2>
        <p>{a}</p>
        <p>{b}</p>
        <aside>
          <b>{h}</b>
          <p>{q}</p>
        </aside>
        <p>{d}</p>
        {idx === 5 && (
          <a className="underline" href="/agent-test-planner.csv" download>
            Download the free planner
          </a>
        )}
      </article>
      <div className="readerTools">
        <button disabled={!idx} onClick={() => turn(idx - 1)}>
          Previous
        </button>
        {idx < 5 ? (
          <button className="hk-dark" onClick={() => turn(idx + 1)}>
            Next lesson <ArrowRight size={16} />
          </button>
        ) : (
          <a className="hk-dark" href="/agent-lab">
            Try the workbook
          </a>
        )}
      </div>
      <p className="text-sm mt-5">
        {user
          ? "Reading position syncs with your account."
          : "Progress stays in this browser when storage is available."}{" "}
        <a className="underline" href="/license">
          Reading license
        </a>
      </p>
    </main>
  );
}
