"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useSession } from "./Session";

type Order = { transaction_id: string; created_at: string; revoked_at: string | null };

async function accountRequest(path: string, body?: object) {
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error("Sign in to Hassaan Editions first.");
  return fetch(path, {
    method: body ? "POST" : "GET",
    cache: "no-store",
    headers: {
      Authorization: "Bearer " + data.session.access_token,
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
}

export function SandboxOrders({ owner = false }: { owner?: boolean }) {
  const { user, ready } = useSession();
  const [result, setResult] = useState<{ orders: Order[]; identity: string }>();
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const [reader, setReader] = useState<{ url: string; identity: string }>();
  const [claim, setClaim] = useState("");
  const identity = user?.id;

  const load = useCallback(async () => {
    if (!identity) return;
    try {
      const response = await accountRequest(owner ? "/api/sandbox/owner" : "/api/sandbox/account");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Unable to load orders.");
      setResult({ orders: data.orders, identity });
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Unable to load orders.");
    }
  }, [identity, owner]);

  useEffect(() => {
    function start() {
      void load();
      if (!owner) {
        try { setClaim(sessionStorage.getItem("editions-test-order") ?? ""); } catch {}
      }
    }
    start();
  }, [load, owner]);

  useEffect(() => () => {
    if (reader) URL.revokeObjectURL(reader.url);
  }, [reader]);

  async function update(transaction: string, action: "claim" | "revoke") {
    setBusy(true);
    setFeedback("");
    try {
      const response = await accountRequest("/api/sandbox/" + (action === "claim" ? "account" : "owner"), { transaction });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not update this order.");
      if (action === "claim") {
        setClaim("");
        setFeedback("Agent Reliability Lab was added to your test library.");
      } else {
        setFeedback("Test order access was revoked.");
      }
      await load();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not update this order.");
    } finally {
      setBusy(false);
    }
  }

  async function open(order: Order, read: boolean) {
    if (!identity) return;
    setBusy(true);
    setFeedback("");
    try {
      const params = new URLSearchParams({ transaction: order.transaction_id });
      if (read) params.set("read", "true");
      const response = await accountRequest("/api/sandbox/download?" + params);
      if (!response.ok) throw new Error(
        response.status === 409
          ? "Paddle is still confirming the test order."
          : "This file is unavailable for this account.",
      );
      const link = URL.createObjectURL(await response.blob());
      if (read) {
        setReader({ url: link, identity });
      } else {
        const download = document.createElement("a");
        download.href = link;
        download.download = "Agent-Reliability-Lab-Sandbox.zip";
        download.click();
        setTimeout(() => URL.revokeObjectURL(link), 1000);
        setFeedback("Test ZIP ready.");
      }
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Unable to open the file.");
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return <p>Checking your session…</p>;
  if (!identity) return <p><Link href="/account">Sign in</Link> to {owner ? "manage the store" : "see saved test purchases"}.</p>;

  const orders = result?.identity === identity ? result.orders : undefined;

  return (
    <section aria-label={owner ? "Sandbox orders administration" : "Sandbox library"}>
      {!owner && claim && !orders?.some((order) => order.transaction_id === claim) && (
        <div className="orderBox">
          <strong>Completed a test checkout in this browser?</strong>
          <p>You can save the order if you started checkout while signed in to this account.</p>
          <button className="hk-dark" type="button" onClick={() => update(claim, "claim")} disabled={busy}>Save to my library</button>
        </div>
      )}
      {orders?.length === 0 && <p>No test orders yet.</p>}
      {orders?.map((order) => (
        <article key={order.transaction_id} className="orderBox">
          <h2>Agent Reliability Lab</h2>
          <p>Sandbox · {new Date(order.created_at).toLocaleDateString()} · {order.revoked_at ? "Revoked" : "Access granted"}</p>
          <details><summary>Order reference</summary><code className="break-all">{order.transaction_id}</code></details>
          {!order.revoked_at && (
            owner ? (
              <details className="mt-3">
                <summary>Revoke access</summary>
                <p>This removes access to this test download and website reader.</p>
                <button className="hk-pill" type="button" disabled={busy} onClick={() => update(order.transaction_id, "revoke")}>Revoke test access</button>
              </details>
            ) : (
              <div className="flex flex-wrap gap-3 mt-3">
                <button className="hk-dark" type="button" disabled={busy} onClick={() => open(order, true)}>Open website reader</button>
                <button className="hk-pill" type="button" disabled={busy} onClick={() => open(order, false)}>Download test ZIP</button>
              </div>
            )
          )}
        </article>
      ))}
      {reader?.identity === identity && (
        <section className="orderBox">
          <h2>Workbook sample reader</h2>
          <button className="hk-pill mb-3" type="button" onClick={() => setReader(undefined)}>Close reader</button>
          <iframe title="Agent Reliability Lab sample reader" sandbox="allow-scripts" src={reader.url} className="w-full min-h-[35rem] border border-stone-300 rounded-md" />
        </section>
      )}
      {feedback && <p role="status">{feedback}</p>}
    </section>
  );
}
