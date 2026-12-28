"use client";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase as db } from "@/lib/supabase";
import { items } from "@/lib/items";
type List = { list: string[]; change: (url: string) => void };
const Context = createContext<{
  user: User | null;
  ready: boolean;
  cart: List;
  saved: List;
  idx: number;
  turn: (n: number) => void;
} | null>(null);
export function useSession() {
  return useContext(Context)!;
}
export function useList(key: string) {
  const s = useSession();
  return key === "hkCart" ? s.cart : s.saved;
}
function read(key: string) {
  try {
    const a = JSON.parse(localStorage.getItem(key) || "[]");
    return items
      .filter(
        (x) =>
          Array.isArray(a) &&
          a.includes(x.href) &&
          (key !== "hkCart" || x.price),
      )
      .map((x) => x.href);
  } catch {
    return [];
  }
}
function toggle(list: string[], href: string) {
  return list.includes(href) ? list.filter((x) => x !== href) : [...list, href];
}
export function Session({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null),
    [ready, setReady] = useState(false);
  const [bag, setBag] = useState<string[]>([]),
    [fav, setFav] = useState<string[]>([]),
    [idx, setIdx] = useState(0),
    [error, warn] = useState("");
  const version = useRef(0),
    queue = useRef(Promise.resolve());
  useEffect(() => {
    const invalidate = () => {
      version.current++;
    };
    function cart() {
      setBag(read("hkCart"));
    }
    cart();
    window.addEventListener("storage", cart);
    const { data } = db.auth.onAuthStateChange((event, session) => {
      if (event === "TOKEN_REFRESHED") return;
      const v = ++version.current,
        u = session?.user || null;
      setUser(u);
      setReady(false);
      setFav([]);
      setIdx(0);
      if (!u) {
        setFav(read("hkSaved"));
        try {
          const n = Number(localStorage.getItem("hkPage"));
          if (Number.isInteger(n) && n >= 0 && n <= 5) setIdx(n);
        } catch {}
        setReady(true);
        return;
      }
      setTimeout(async () => {
        if (v !== version.current) return;
        const [f, p] = await Promise.all([
          db.from("favorites").select("slug").eq("user_id", u.id),
          db
            .from("reading_progress")
            .select("chapter")
            .eq("user_id", u.id)
            .eq("slug", "seven-cups")
            .maybeSingle(),
        ]);
        if (v !== version.current) return;
        if (f.error || p.error)
          warn("Could not load your saved items. Please reload.");
        setFav(
          items
            .filter((i) => f.data?.some((a) => a.slug === i.slug))
            .map((i) => i.href),
        );
        setIdx(p.data?.chapter ?? 0);
        setReady(true);
      }, 0);
    });
    return () => {
      invalidate();
      data.subscription.unsubscribe();
      window.removeEventListener("storage", cart);
    };
  }, []);
  function local(k: string, x: unknown) {
    try {
      localStorage.setItem(k, JSON.stringify(x));
      window.dispatchEvent(new Event("hkchange"));
    } catch {
      warn("Browser storage is unavailable. Changes may be lost.");
    }
  }
  function sync(save: () => PromiseLike<{ error: unknown }>) {
    const v = version.current;
    queue.current = queue.current
      .then(async () => {
        if (v === version.current && (await save()).error) throw Error();
      })
      .catch(() => warn("Changes did not sync. Reload and try again."));
  }
  const cart = {
    list: bag,
    change: (url: string) => {
      const next = toggle(bag, url);
      setBag(next);
      local("hkCart", next);
    },
  };
  const saved = {
    list: fav,
    change: (href: string) => {
      const slug = items.find((i) => i.href === href)?.slug;
      if (!ready || !slug) return;
      const next = toggle(fav, href);
      setFav(next);
      if (!user) return local("hkSaved", next);
      const row = { user_id: user.id, slug };
      sync(() =>
        next.includes(href)
          ? db.from("favorites").insert(row)
          : db.from("favorites").delete().match(row),
      );
    },
  };
  function turn(chapter: number) {
    if (!ready) return;
    setIdx(chapter);
    if (!user) return local("hkPage", chapter);
    sync(() =>
      db
        .from("reading_progress")
        .upsert({ user_id: user.id, slug: "seven-cups", chapter }),
    );
  }
  return (
    <Context.Provider value={{ user, ready, cart, saved, idx, turn }}>
      {error && (
        <p role="alert" className="text-center p-3">
          {error}
        </p>
      )}
      {children}
    </Context.Provider>
  );
}
export function Save({ href }: { href: string }) {
  const { saved, ready } = useSession();
  const on = saved.list.includes(href);
  return (
    <button
      disabled={!ready}
      className="hk-pill"
      aria-pressed={on}
      onClick={() => saved.change(href)}
    >
      {on ? "♥ Saved" : "♡ Save to favorites"}
    </button>
  );
}
