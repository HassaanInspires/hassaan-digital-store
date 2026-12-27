import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

const LEMONSQUEEZY_WEBHOOK_SECRET = process.env.LEMONSQUEEZY_WEBHOOK_SECRET || "";

export async function POST(req: Request) {
  try {
    if (!LEMONSQUEEZY_WEBHOOK_SECRET) return new Response(null,{status:503});
    // 1. Get the raw body for signature verification
    const rawBody = await req.text();
    const signature = req.headers.get("x-signature") || "";

    // 2. Verify HMAC SHA-256 signature
    const hmac = crypto.createHmac("sha256", LEMONSQUEEZY_WEBHOOK_SECRET);
    const digest = Buffer.from(hmac.update(rawBody).digest("hex"), "utf8");
    const signatureBuffer = Buffer.from(signature, "utf8");

    if (digest.length !== signatureBuffer.length || !crypto.timingSafeEqual(digest, signatureBuffer)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // 3. Parse the payload
    const payload = JSON.parse(rawBody);
    const eventName = payload.meta.event_name;
    const orderId = payload.data.id;
    const attributes = payload.data.attributes;

    if (eventName !== "order_created" || attributes.status !== "paid" || attributes.test_mode !== false)
      return NextResponse.json({ignored:true});
    if(process.env.LEMONSQUEEZY_MODE!=="live" || !process.env.LEMONSQUEEZY_STORE_ID ||
       String(attributes.store_id)!==process.env.LEMONSQUEEZY_STORE_ID) return new Response(null,{status:403});
    // Lemon Squeezy delivers files. Optional internal reporting is separate.
    if(process.env.LEMONSQUEEZY_SYNC_ORDERS!=="false"){
      const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
      const {error}=await db.from("orders").upsert({
        lemon_order_id:orderId,customer_email:attributes.user_email,customer_name:attributes.user_name,
        variant_id:attributes.first_order_item.variant_id,total_usd:attributes.total_usd/100,status:"paid"
      },{onConflict:"lemon_order_id",ignoreDuplicates:true});
      if(error)return new Response(null,{status:503});
    }
    return NextResponse.json({received:true});
  } catch {
    return new Response(null,{status:400});
  }
}
