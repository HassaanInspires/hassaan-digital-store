import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { url } from "@/lib/supabase";
export async function POST(req: Request) {
  const secret = process.env.ESTORE_TEST_WEBHOOK_SECRET,
    key = process.env.ESTORE_SERVICE_ROLE_KEY,
    store = process.env.ESTORE_TEST_STORE_ID;
  const end = (status: number) => new Response(null, { status });
  if (!secret || !store || !key || process.env.VERCEL_ENV === "production")
    return end(503);
  const sig = req.headers.get("x-signature") || "";
  if (!/^[a-f0-9]{64}$/.test(sig)) return end(401);
  const reader = req.body?.getReader();
  if (!reader) return end(400);
  const chunks: Buffer[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 131072) {
      await reader.cancel();
      return end(413);
    }
    chunks.push(Buffer.from(value));
  }
  const raw = Buffer.concat(chunks);
  if (
    !crypto.timingSafeEqual(
      crypto.createHmac("sha256", secret).update(raw).digest(),
      Buffer.from(sig, "hex"),
    )
  )
    return end(401);
  try {
    const { meta, data } = JSON.parse(raw.toString());
    if (!["order_created", "order_refunded"].includes(meta.event_name))
      return end(204);
    const a = data.attributes,
      item = a.first_order_item;
    if (
      data.type !== "orders" ||
      !/^\d+$/.test(data.id) ||
      a.test_mode !== true ||
      String(a.store_id) !== store ||
      String(item.product_id) !== "1543190"
    )
      return end(403);
    const paid = meta.event_name === "order_created";
    if (
      (paid
        ? a.status !== "paid"
        : !["refunded", "partial_refund"].includes(a.status)) ||
      !Number.isSafeInteger(a.total_usd) ||
      a.total_usd < 0 ||
      !Number.isSafeInteger(item.variant_id) ||
      !a.user_email
    )
      return end(400);
    const db = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    // Insert first so delayed creation cannot resurrect refunded orders.
    const { error } = await db
      .from("orders")
      .upsert(
        {
          lemon_order_id: data.id,
          customer_email: a.user_email,
          variant_id: item.variant_id,
          total_usd: a.total_usd / 100,
          status: a.status,
          test_mode: true,
        },
        { onConflict: "lemon_order_id", ignoreDuplicates: true },
      );
    if (error) return end(503);
    if (!paid) {
      const result = await db
        .from("orders")
        .update({ status: a.status })
        .eq("lemon_order_id", data.id)
        .eq("test_mode", true)
        .neq("status", "refunded");
      if (result.error) return end(503);
    }
    return end(204);
  } catch {
    return end(400);
  }
}
