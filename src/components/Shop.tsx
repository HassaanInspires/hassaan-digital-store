"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import {
  UserRound,
  Zap,
  Heart,
  ShoppingBag,
  Search,
  ArrowDown,
  ArrowUpRight,
  ArrowDownUp,
  BookOpen,
  Layers,
  LayoutGrid,
  NotebookPen,
  FileText,
  Gift,
  X,
  Menu,
} from "lucide-react";
import { items as allItems } from "@/lib/items";
import { useList } from "./Session";
import type { Item } from "@/lib/shop";
import { usePathname } from "next/navigation";
function Mark() {
  return (
    <svg
      className="mark"
      width="34"
      height="34"
      viewBox="-20 -20 40 40"
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          x="-3"
          y="-19"
          width="6"
          height="19.5"
          transform={"rotate(" + 36 * i + ")"}
        />
      ))}
    </svg>
  );
}
function Lines({ n }: { n: number }) {
  return (
    <svg
      viewBox="-170 -100 340 200"
      aria-hidden="true"
      className="lines"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.45"
    >
      {Array.from({ length: 24 }, (_, i) =>
        n === 0 ? (
          <ellipse
            key={i}
            rx="44"
            ry="72"
            transform={
              "translate(" + (i * 4 - 46) + " 0) rotate(" + i * 7 + ")"
            }
          />
        ) : n === 1 ? (
          <ellipse
            key={i}
            rx="72"
            ry="24"
            transform={"rotate(" + i * 15 + ") translate(17 0)"}
          />
        ) : n === 2 ? (
          <rect
            key={i}
            x="-61"
            y="-61"
            width="122"
            height="122"
            rx="5"
            transform={
              "translate(" + (i * 3 - 34) + " 0) rotate(" + i * 4 + ")"
            }
          />
        ) : (
          <path
            key={i}
            d="M-116 10 Q-64 -94 0 0T116 -10"
            transform={
              "translate(0 " +
              (i * 2.7 - 31) +
              ") rotate(" +
              (i * 1.5 - 17) +
              ")"
            }
          />
        ),
      )}
    </svg>
  );
}
export function Poster({ id }: { id: number }) {
  return (
    <div className={"poster cover" + id} aria-hidden="true">
      <div className="book">
        <b>
          {
            [
              "Agent Reliability Lab",
              "Seven Cups, Five Left",
              "Agent Test Planner",
              "Tool Permissions Checklist",
            ][id]
          }
        </b>
        <Lines n={id} />
      </div>
    </div>
  );
}
function Hero() {
  return (
    <>
      <section className="studioHero">
        <div>
          <small>INDEPENDENT DIGITAL STORE</small>
          <h1>
            Digital tools for
            <br />
            <i>curious minds.</i>
          </h1>
          <p>
            Workbooks, short reads and templates for building better AI agents.
          </p>
          <a className="hk-dark" href="#products">
            Explore the shop <ArrowDown size={17} />
          </a>
        </div>
        <a
          className="photo"
          href="/agent-lab"
          aria-label="Explore Agent Reliability Lab"
        ></a>
      </section>
    </>
  );
}
export function BagButton() {
  const bag = useList("hkCart");
  const added = bag.list.includes("/agent-lab");
  return (
    <div className="flex gap-2 flex-wrap justify-end items-center">
      {added && (
        <a className="hk-dark" href="/cart">
          View cart
        </a>
      )}
      <button
        className={added ? "hk-pill" : "hk-dark"}
        onClick={() => bag.change("/agent-lab")}
      >
        {added ? "Remove" : "Add to cart"}
      </button>
    </div>
  );
}
export function Header({
  items,
  preview,
}: {
  items: Item[];
  preview: boolean;
}) {
  const fav = useList("hkSaved"),
    bag = useList("hkCart"),
    [mode, setMode] = useState("Saved");
  const dialog = useRef<HTMLDialogElement>(null);
  const group = mode === "Saved" ? fav : bag;
  const selected = items.filter((i) => group.list.includes(i.href));
  function open(title: string) {
    setMode(title);
    dialog.current?.showModal();
  }
  const path = usePathname();
  const [q, query] = useState("");
  const links = (
    <>
      <a
        aria-current={path === "/" || path === "/catalog" ? "page" : undefined}
        href="/catalog"
      >
        Shop
      </a>
      <a
        aria-current={path === "/pricing" ? "page" : undefined}
        href="/pricing"
      >
        Pricing
      </a>
      <a aria-current={path === "/read" ? "page" : undefined} href="/read">
        Free ebook
      </a>
      <a
        aria-current={path === "/library" ? "page" : undefined}
        href="/library"
      >
        My library
      </a>
      <a aria-current={path === "/help" ? "page" : undefined} href="/help">
        Help
      </a>
    </>
  );
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        open("Search");
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (mode === "Search") dialog.current?.querySelector("input")?.focus();
  }, [mode]);
  const results = items.filter((i) =>
    (i.kind + " " + i.title + " " + i.format)
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  return (
    <header className="hk-head hk-wrap">
      <Link href="/" className="hk-logo">
        <Mark />
        Hassaan Editions
      </Link>
      <nav>{links}</nav>
      <button
        aria-label="Search products"
        onClick={() => {
          query("");
          open("Search");
          dialog.current?.querySelector("input")?.focus();
        }}
      >
        <Search size={21} />
      </button>
      <a className="storeLibrary" href="/library" aria-label="My Library">
        <BookOpen size={21} />
      </a>
      <a className="heart" aria-label="Favorites" href="/favorites">
        <Heart size={21} fill={fav.list.length ? "currentColor" : "none"} />
      </a>
      <a className="person" aria-label="Account" href="/account">
        <UserRound size={21} />
      </a>
      {preview && (
        <a
          aria-label={"Cart (" + bag.list.length + ")"}
          className="hk-pill bag"
          href="/cart"
        >
          <ShoppingBag size={17} />
          <span>Cart</span> ({bag.list.length})
        </a>
      )}
      <button
        className="storeMenu"
        aria-label="Menu"
        onClick={() => open("Menu")}
      >
        <Menu size={21} />
      </button>
      <dialog aria-label={mode} className="hk-dialog" ref={dialog}>
        <div className="hk-row">
          <h2>{mode}</h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        {mode === "Search" ? (
          <>
            <input
              className="query"
              type="search"
              aria-label="Find products"
              placeholder="Search by title or format"
              value={q}
              onChange={(e) => query(e.target.value)}
            />
            {!results.length && <p>No matches. Try “ebook” or “CSV”.</p>}
            {results.map((x) => (
              <a className="result" href={x.href} key={x.href}>
                {x.title}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </>
        ) : mode === "Menu" ? (
          <div className="grid gap-5 py-6">
            {links}
            <a href="/orders">Orders and downloads</a>
            <a href="/account">Account</a>
            <a href="/contact">Contact support</a>
            <a href="/favorites">Favorites</a>
            <button onClick={() => setMode("Search")}>Search products</button>
          </div>
        ) : (
          <>
            {!selected.length && (
              <p className="py-6">
                {mode === "Cart"
                  ? "Your cart is empty."
                  : "Use the heart on a product to save it here."}
              </p>
            )}
            {selected.map((x) => (
              <div
                key={x.href}
                className="flex gap-3 items-center border-b border-zinc-200 py-5"
              >
                <a
                  href={x.href}
                  download={x.href.includes(".") || undefined}
                  className="underline mr-auto"
                >
                  {x.title}
                </a>
                {x.price
                  ? "$" + x.price
                  : x.kind === "Resources"
                    ? "External"
                    : "Free"}
                <button
                  aria-label={"Remove " + x.title}
                  onClick={() => group.change(x.href)}
                >
                  <X size={18} />
                </button>
              </div>
            ))}
            {mode === "Cart" && selected.length ? (
              <>
                <p className="py-4">
                  Subtotal · ${selected.reduce((a, x) => a + x.price, 0)} USD
                </p>
                <a
                  href="/cart"
                  onClick={() => dialog.current?.close()}
                  className="hk-dark"
                >
                  View cart
                </a>
              </>
            ) : (
              <a className="hk-dark mt-4" href="/catalog">
                Browse products
              </a>
            )}
          </>
        )}
      </dialog>
    </header>
  );
}
export function Shop({
  items,
  home = false,
  showTestPurchase = false,
}: {
  items: Item[];
  home?: boolean;
  showTestPurchase?: boolean;
}) {
  const [cat, setCat] = useState("All"),
    [sort, setSort] = useState("Featured"),
    saved = useList("hkSaved");
  const shown = items.filter(
    (x) =>
      cat === "All" ||
      x.kind === cat ||
      (cat === "Free" && !x.price && x.kind !== "Resources"),
  );
  if (sort !== "Featured")
    shown.sort(
      (a, b) => (sort === "Lowest price" ? 1 : -1) * (a.price - b.price),
    );
  const icons = [LayoutGrid, Layers, BookOpen, NotebookPen, FileText, Gift];
  return (
    <main className="hk-wrap hk-shop">
      {home && <Hero />}
      <section id="products">
        <div className="hk-row">
          <h2>{home ? "The collection" : "All products"}</h2>
          <label className="sort">
            <ArrowDownUp size={16} />
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option>Featured</option>
              <option>Lowest price</option>
              <option>Highest price</option>
            </select>
          </label>
        </div>
        <div className="hk-filters">
          {["All", ...new Set(items.map((x) => x.kind)), "Free"].map((c, i) => {
            const Icon = icons[i] || Gift;
            return (
              <button
                key={c}
                aria-pressed={c === cat}
                className="hk-pill"
                onClick={() => setCat(c)}
              >
                <Icon size={16} />
                {c === "All" ? "All products" : c}
              </button>
            );
          })}
        </div>
        <div className="hk-grid">
          {shown.map((x) => {
            const index = allItems.findIndex((i) => i.href === x.href),
              active = saved.list.includes(x.href);
            return (
              <article key={x.href}>
                <a href={x.href}>
                  <Poster id={index % 4} />
                  <div className="cardInfo">
                    <small>
                      {["Workbook", "Ebook", "Template", "Guide"][index] ||
                        x.kind}
                    </small>
                    <div className="title">
                      <span>{x.title}</span>
                      <strong>{x.price ? "$" + x.price + " USD" : "Free"}</strong>
                    </div>
                    <p>{x.format}</p>
                    <div className="productLink">
                      {[
                        "Workbook details",
                        "Read the free ebook",
                        "Preview planner",
                        "Open checklist",
                      ][index] || "View details"}
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </a>
                <button
                  aria-pressed={active}
                  aria-label={(active ? "Remove " : "Save ") + x.title + (active ? " from wishlist" : " to wishlist")}
                  className="hk-save"
                  onClick={() => saved.change(x.href)}
                >
                  <Heart fill={active ? "currentColor" : "none"} size={18} />
                </button>
                {showTestPurchase && x.slug === "agent-reliability-lab" && (
                  <QuickBuy item={x} />
                )}
              </article>
            );
          })}
        </div>
      </section>
      <aside className="start">
        <BookOpen />
        <div>
          <h2>New to AI agents?</h2>
          <p>
            Start with a tea stall, a request for seven cups and only five cups
            in stock.
          </p>
        </div>
        <a href="/read">
          Read the story <ArrowUpRight size={17} />
        </a>
      </aside>
    </main>
  );
}

function QuickBuy({ item }: { item: Item }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="hk-dark quickBuyTrigger"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Zap size={15} aria-hidden="true" /> Quick Buy
      </button>
      <dialog ref={dialog} className="quickBuySheet" aria-labelledby="quick-buy-title">
        <div className="quickBuyHead">
          <h2 id="quick-buy-title">Quick Buy</h2>
          <form method="dialog">
            <button type="submit" aria-label="Close Quick Buy">
              <X size={21} aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className="quickBuySummary">
          <h3>{item.title}</h3>
          <strong>${item.price} USD</strong>
        </div>
        <p>One-time purchase · {item.format}</p>
        <p className="quickBuyNote">Test checkout only. No real charge.</p>
        <Link className="hk-dark quickBuyContinue" href="/checkout/sandbox">
          Continue to test checkout <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </dialog>
    </>
  );
}
