"use client";
import { useEffect, useRef, useState } from "react";
import { useSession } from "@/components/Session";
import { supabase } from "@/lib/supabase";

const freshLink = "Request a fresh sign-in link below and open it in this browser.";

function finishEmailSignIn(): Promise<string> | null {
  const url = new URL(window.location.href);
  const fragment = new URLSearchParams(url.hash.slice(1));
  const code = url.searchParams.get("code");
  const flowId = url.searchParams.get("sb_flow_id") ?? fragment.get("sb_flow_id");
  const hasError = [url.searchParams, fragment].some((params) =>
    ["error", "error_code", "error_description"].some((key) => params.has(key)),
  );

  if (!code && !hasError) return null;

  window.history.replaceState(window.history.state, "", url.pathname);
  if (hasError || !code) {
    return Promise.resolve(`This sign-in link may have expired or already been used. ${freshLink}`);
  }

  return supabase.auth
    .exchangeCodeForSession(code, flowId === null ? undefined : { flowId })
    .then(({ error }) => {
      if (error?.code === "pkce_code_verifier_not_found") {
        return `Open the link in the same browser where you requested it. ${freshLink}`;
      }
      return error ? `We couldn't finish signing in. ${freshLink}` : "You're signed in.";
    })
    .catch(() => `We couldn't finish signing in. ${freshLink}`);
}

export default function Account() {
  const { user, ready } = useSession();
  const [msg, set] = useState(""),
    [busy, working] = useState(false);
  const [checkingLink, setCheckingLink] = useState(true);
  const callback = useRef<Promise<string> | null | undefined>(undefined);

  useEffect(() => {
    // Keep the same exchange when React reruns the effect.
    if (callback.current === undefined) callback.current = finishEmailSignIn();
    let active = true;
    Promise.resolve(callback.current).then((message) => {
      if (!active) return;
      if (message) set(message);
      setCheckingLink(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="paper copy">
      <small>HASSAAN EDITIONS / ACCOUNT</small>
      <h1>{user ? "Your account" : "Keep your place."}</h1>
      {checkingLink || !ready ? (
        <p role="status">Checking your sign-in…</p>
      ) : user ? (
        <>
          <p>Signed in as {user.email}</p>
          <p><a className="hk-dark" href="/library">Continue to my library</a></p>
          <p><a href="/checkout/sandbox">Start a test checkout</a></p>
          <button
            className="hk-pill"
            onClick={async () => {
              const { error } = await supabase.auth.signOut({ scope: "local" });
              set(error ? "Could not sign out. Try again." : "Signed out.");
            }}
          >
            Sign out
          </button>
        </>
      ) : (
        <>
          <p>
            Sign in or create a free account to sync favorites and ebook
            progress. Your guest saves stay separate on this device. You can
            browse and download free resources as a guest. Public sign-in is
            still being set up.
          </p>
          <form
            className="orderState"
            onSubmit={async (e) => {
              e.preventDefault();
              const email = String(
                new FormData(e.currentTarget).get("email"),
              ).trim();
              working(true);
              set("");
              try {
                const { error } = await supabase.auth.signInWithOtp({
                  email,
                  options: { emailRedirectTo: location.origin + "/account" },
                });
                set(
                  error
                    ? "Could not send a sign-in link. Wait a minute and retry, or contact support."
                    : "Check your email. If your mail app opens links in its own browser, copy the sign-in link and paste it into this browser.",
                );
              } catch {
                set("Could not send a sign-in link. Wait a minute and retry, or contact support.");
              } finally {
                working(false);
              }
            }}
          >
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>
            <button className="hk-dark" disabled={busy}>
              {busy ? "Sending…" : "Email me a sign-in link"}
            </button>
          </form>
        </>
      )}
      <p role="status">{msg}</p>
      <nav>
        <a href="/library">My library</a>
        <a href="/favorites">Favorites</a>
        <a href="/orders">Orders</a>
        <a href="/privacy">Privacy</a>
      </nav>
    </main>
  );
}
