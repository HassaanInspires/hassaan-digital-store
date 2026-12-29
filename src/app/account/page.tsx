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

const returnKey = "editions-sign-in-return";

function requestedReturn(url: URL) {
  const next = url.searchParams.get("next");
  if (next === "checkout") return "/checkout/sandbox";
  if (next === "admin") return "/admin";
  if (next === "library") return "/library";
  if (next !== "orders") return null;
  const order = url.searchParams.get("order");
  return order && /^txn_[a-z0-9]{26}$/.test(order) ? "/orders?order=" + order : "/orders";
}

function finishReturn() {
  try {
    const target = localStorage.getItem(returnKey);
    localStorage.removeItem(returnKey);
    if (target && /^(?:\/orders(?:\?order=txn_[a-z0-9]{26})?|\/library|\/admin|\/checkout\/sandbox)$/.test(target)) {
      window.location.assign(target);
    }
  } catch {}
}

export default function Account() {
  const { user, ready } = useSession();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [checkingLink, setCheckingLink] = useState(true);
  const callback = useRef<Promise<string> | null | undefined>(undefined);

  useEffect(() => {
    if (callback.current === undefined) callback.current = finishEmailSignIn();
    let active = true;
    Promise.resolve(callback.current).then((result) => {
      if (!active) return;
      if (result === "You're signed in.") finishReturn();
      if (result) setMessage(result);
      setCheckingLink(false);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!cooldown) return;
    const timeout = window.setTimeout(() => setCooldown(false), 60000);
    return () => window.clearTimeout(timeout);
  }, [cooldown]);

  async function sendEmail() {
    if (busy || cooldown) return;
    setBusy(true);
    setMessage("");
    try {
      const target = requestedReturn(new URL(location.href));
      try {
        if (target) localStorage.setItem(returnKey, target);
        else localStorage.removeItem(returnKey);
      } catch {}
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: location.origin + "/account" },
      });
      if (error) {
        setMessage("Could not send the email. Wait a minute and try again, or contact support.");
        return;
      }
      setSent(true);
      setCooldown(true);
      setMessage("Check your inbox or spam folder for an email from Hassaan Editions.");
    } catch {
      setMessage("Could not send the email. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(code: string) {
    setBusy(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: email.trim(), token: code.trim(), type: "email",
      });
      if (error) {
        setMessage("That code is invalid or expired. Use the newest email or request another.");
        return;
      }
      setMessage("You're signed in.");
      finishReturn();
    } catch {
      setMessage("Could not verify the code. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut(scope: "local" | "global") {
    setBusy(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.signOut({ scope });
      if (!error || scope === "local") setSent(false);
      setMessage(
        error
          ? scope === "local"
            ? "You signed out here. The server could not confirm the session was revoked."
            : "Could not sign out of all devices. Try again."
          : "Signed out.",
      );
    } catch {
      setMessage("The sign-out request failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="paper copy">
      <h1>{user ? "Your account" : "Sign in to Hassaan Editions"}</h1>
      {checkingLink || !ready ? (
        <p role="status">Checking your sign-in…</p>
      ) : user ? (
        <>
          <p>Signed in as <strong>{user.email}</strong></p>
          <nav aria-label="Account shortcuts">
            <a className="hk-dark" href="/library">Open My Library</a>
            <a href="/orders">Orders and downloads</a>
            <a href="/favorites">Favorites</a>
          </nav>
          <h2>Security</h2>
          <p>Use the email address you entered at checkout to find a purchase.</p>
          <button type="button" className="hk-pill" disabled={busy} onClick={() => signOut("local")}>Sign out on this device</button>
          <details>
            <summary>Sign out of all devices</summary>
            <p>You'll need to sign in again on each device.</p>
            <button type="button" className="hk-pill" disabled={busy} onClick={() => signOut("global")}>Confirm sign-out everywhere</button>
          </details>
        </>
      ) : sent ? (
        <>
          <h2>Check your email</h2>
          <p>We sent a sign-in email to <strong>{email}</strong>.</p>
          <p>Open its link in this browser. If it includes a code, you can enter it here.</p>
          <form className="orderState" onSubmit={(event) => {
            event.preventDefault();
            void verifyCode(String(new FormData(event.currentTarget).get("code") ?? ""));
          }}>
            <label>Sign-in code
              <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" required />
            </label>
            <button className="hk-dark" disabled={busy}>Verify code</button>
          </form>
          <nav aria-label="Email sign-in options">
            <button className="hk-pill" disabled={busy} onClick={() => { setSent(false); setMessage(""); }}>Change email</button>
            <button className="hk-pill" disabled={busy || cooldown} onClick={() => sendEmail()}>
              {cooldown ? "Resend available in a minute" : "Resend email"}
            </button>
          </nav>
        </>
      ) : (
        <>
          <p>Use your email to open your library, sync favorites or recover a purchase. Free resources are available without an account.</p>
          <form className="orderState" onSubmit={(event) => {
            event.preventDefault();
            void sendEmail();
          }}>
            <label>Email address
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com"
                value={email} onChange={(event) => { setEmail(event.target.value); setCooldown(false); }} />
            </label>
            <button className="hk-dark" disabled={busy || cooldown}>
              {busy ? "Sending…" : "Send sign-in email"}
            </button>
          </form>
        </>
      )}
      <p role="status">{message}</p>
      <p><a href="/contact">Get sign-in help</a> · <a href="/privacy">Privacy</a></p>
    </main>
  );
}
