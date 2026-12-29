import { createClient } from "@supabase/supabase-js";
import { supabase, url } from "@/lib/supabase";

export const privateHeaders = { "Cache-Control": "private, no-store" };

export function ordersDatabase() {
  const key = process.env.EDITIONS_DB_SECRET;
  if (!key?.startsWith("sb_secret_")) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function verifiedCustomer(request: Request) {
  const authorization = request.headers.get("authorization") ?? "";
  if (!authorization.startsWith("Bearer ")) return null;
  const { data, error } = await supabase.auth.getUser(authorization.slice(7));
  if (error || !data.user?.email_confirmed_at || !data.user.email || data.user.is_anonymous) {
    return null;
  }
  return { id: data.user.id, email: data.user.email.trim().toLowerCase() };
}

export function sameOrigin(request: Request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

export function orderJson(payload: object, status = 200) {
  return Response.json(payload, { status, headers: privateHeaders });
}

export const orderColumns = "transaction_id, created_at, revoked_at";

export async function ownerDatabase(request: Request) {
  const customer = await verifiedCustomer(request);
  const db = ordersDatabase();
  if (!customer || !db) return null;
  const { data, error } = await db
    .from("editions_store_owners")
    .select("email")
    .eq("email", customer.email)
    .maybeSingle();
  return !error && data ? db : null;
}
