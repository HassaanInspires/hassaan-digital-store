import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { checkoutCookie, verifySandboxOrder } from "@/lib/paddle-sandbox";
import { orderJson, ordersDatabase, privateHeaders, verifiedCustomer } from "@/lib/editions-orders";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const transaction = query.get("transaction") ?? "";
  if (!/^txn_[a-z0-9]{26}$/.test(transaction)) return orderJson({ status: "denied" }, 403);

  const db = ordersDatabase();
  const customer = await verifiedCustomer(request);
  let nonce: string | null = (await cookies()).get(checkoutCookie)?.value ?? "";
  if (db) {
    const { data, error } = await db
      .from("editions_sandbox_orders")
      .select("user_id, revoked_at")
      .eq("transaction_id", transaction)
      .maybeSingle();
    if (error) return orderJson({ status: "unavailable" }, 503);
    if (data?.revoked_at) return orderJson({ status: "denied" }, 403);
    if (data || query.has("read")) {
      if (!customer || data?.user_id !== customer.id) return orderJson({ status: "denied" }, 403);
      nonce = null;
    }
  } else if (query.has("read")) {
    return orderJson({ status: "unavailable" }, 503);
  }

  const result = await verifySandboxOrder(transaction, nonce, customer?.id, true);
  if (result !== "confirmed") {
    const status = result === "pending" ? 409 : result === "unavailable" ? 503 : 403;
    return orderJson({ status: result }, status);
  }

  if (query.has("read")) {
    const html = await readFile(path.join(process.cwd(), "public/agent-lab-sample.html"), "utf8");
    return new Response(html, {
      headers: { ...privateHeaders, "Content-Type": "text/html; charset=utf-8" },
    });
  }
  const zip = await readFile(path.join(process.cwd(), "src/assets/workbook-sandbox.zip"));
  return new Response(new Uint8Array(zip), {
    headers: {
      ...privateHeaders,
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="Agent-Reliability-Lab-Sandbox.zip"',
    },
  });
}
