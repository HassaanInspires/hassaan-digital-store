import { cookies } from "next/headers";
import { checkoutCookie, verifySandboxOrder } from "@/lib/paddle-sandbox";
import {
  orderColumns,
  orderJson,
  ordersDatabase,
  sameOrigin,
  verifiedCustomer,
} from "@/lib/editions-orders";

export async function GET(request: Request) {
  const customer = await verifiedCustomer(request);
  if (!customer) return orderJson({ error: "Sign in first." }, 401);
  const db = ordersDatabase();
  if (!db) return orderJson({ error: "Test order storage is unavailable." }, 503);
  const { data, error } = await db
    .from("editions_sandbox_orders")
    .select(orderColumns)
    .eq("user_id", customer.id)
    .order("created_at", { ascending: false })
    .limit(30);

  return error
    ? orderJson({ error: "Could not load test orders." }, 503)
    : orderJson({ orders: data });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return orderJson({}, 403);
  const customer = await verifiedCustomer(request);
  if (!customer) return orderJson({ error: "Sign in with the account that started checkout." }, 401);
  const db = ordersDatabase();
  if (!db) return orderJson({ error: "Test order storage is unavailable." }, 503);

  let transaction: unknown;
  let recovery: unknown;
  try {
    ({ transaction, recovery } = await request.json());
  } catch {
    return orderJson({}, 400);
  }
  if (typeof transaction !== "string" || !/^txn_[a-z0-9]{26}$/.test(transaction)) {
    return orderJson({}, 400);
  }

  const nonce = (await cookies()).get(checkoutCookie)?.value ?? "";
  const result = recovery === true
    ? await verifySandboxOrder(transaction, null, undefined, false, customer.email)
    : await verifySandboxOrder(transaction, nonce, customer.id);
  if (result === "pending") return orderJson({ error: "Paddle is still confirming the payment. Try again in a moment." }, 409);
  if (result === "unavailable") return orderJson({ error: "Payment verification is temporarily unavailable." }, 503);
  if (result !== "confirmed") {
    return orderJson({ error: recovery === true
      ? "We could not recover this order. Check the reference and sign in with the email used at checkout."
      : "We could not match this browser to the order. Try Find a test order with the checkout email." }, 403);
  }

  const { error } = await db.from("editions_sandbox_orders").upsert(
    { transaction_id: transaction, user_id: customer.id },
    { onConflict: "transaction_id", ignoreDuplicates: true },
  );
  if (error) return orderJson({ error: "Could not save the test order." }, 503);
  const { data, error: lookupError } = await db
    .from("editions_sandbox_orders")
    .select(orderColumns)
    .eq("transaction_id", transaction)
    .eq("user_id", customer.id)
    .maybeSingle();
  if (lookupError) return orderJson({ error: "Could not verify the saved order." }, 503);
  if (!data || data.revoked_at) return orderJson({ error: "This test order is unavailable." }, 403);

  return orderJson({ order: data });
}
