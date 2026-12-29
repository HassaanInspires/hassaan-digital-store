import { verifySandboxOrder } from "@/lib/paddle-sandbox";
import { orderColumns, orderJson, ownerDatabase, sameOrigin } from "@/lib/editions-orders";

export async function GET(request: Request) {
  const db = await ownerDatabase(request);
  if (!db) return orderJson({ error: "Sign in with the store owner account." }, 403);
  const { data, error } = await db
    .from("editions_sandbox_orders")
    .select(orderColumns)
    .order("created_at", { ascending: false })
    .limit(50);
  return error
    ? orderJson({ error: "Could not load test orders." }, 503)
    : orderJson({ orders: data });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return orderJson({}, 403);
  const db = await ownerDatabase(request);
  if (!db) return orderJson({ error: "Sign in with the store owner account." }, 403);

  let transaction: unknown;
  let action: unknown;
  try {
    ({ transaction, action } = await request.json());
  } catch {
    return orderJson({}, 400);
  }
  if (typeof transaction !== "string" || !/^txn_[a-z0-9]{26}$/.test(transaction)) {
    return orderJson({}, 400);
  }
  if (action !== "revoke" && action !== "restore") {
    return orderJson({ error: "Choose a valid order action." }, 400);
  }
  if (action === "restore") {
    const payment = await verifySandboxOrder(transaction, null);
    if (payment !== "confirmed") {
      return orderJson({ error: "Only confirmed test orders without an approved refund or chargeback can be restored." },
        payment === "unavailable" ? 503 : 409);
    }
  }
  const { data, error } = await db
    .from("editions_sandbox_orders")
    .update({ revoked_at: action === "revoke" ? new Date().toISOString() : null })
    .eq("transaction_id", transaction)
    .select(orderColumns)
    .maybeSingle();
  if (error) return orderJson({ error: "Could not update access." }, 503);
  if (!data) return orderJson({ error: "Test order not found." }, 404);
  return orderJson({ order: data });
}
