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
  try {
    ({ transaction } = await request.json());
  } catch {
    return orderJson({}, 400);
  }
  if (typeof transaction !== "string" || !/^txn_[a-z0-9]{26}$/.test(transaction)) {
    return orderJson({}, 400);
  }
  const { error } = await db
    .from("editions_sandbox_orders")
    .update({ revoked_at: new Date().toISOString() })
    .eq("transaction_id", transaction)
    .is("revoked_at", null);
  return error
    ? orderJson({ error: "Could not revoke access." }, 503)
    : orderJson({ revoked: true });
}
