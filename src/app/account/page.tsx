"use client";
import { useState } from "react";
import { useSession } from "@/components/Session";
import { supabase } from "@/lib/supabase";
export default function Account() {
  const { user, ready } = useSession();
  const [msg, set] = useState(""),
    [busy, working] = useState(false);
  return (
    <main className="paper copy">
      <small>HASSAAN EDITIONS / ACCOUNT</small>
      <h1>{user ? "Your account" : "Keep your place."}</h1>
      {!ready ? (
        <p>Checking your session…</p>
      ) : user ? (
        <>
          <p>Signed in as {user.email}</p>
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
                    : "Check your email. Open the link in this browser to finish signing in.",
                );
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
