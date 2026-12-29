import { createHmac, timingSafeEqual } from "node:crypto";

const support = "store@muhammadhassaankhan.com";

export function verifiedPaddleNotification(body: string, header: string | null, secret: string, now = Date.now()) {
  const parts = (header ?? "").split(";");
  const timestamp = parts.find((value) => value.startsWith("ts="))?.slice(3);
  if (!timestamp || !/^\d+$/.test(timestamp) || Math.abs(now - Number(timestamp) * 1000) > 5000) {
    return false;
  }
  const expected = createHmac("sha256", secret).update(timestamp + ":" + body).digest();
  return parts.some((part) => {
    const value = part.startsWith("h1=") ? part.slice(3) : "";
    return /^[a-f0-9]{64}$/i.test(value) && timingSafeEqual(Buffer.from(value, "hex"), expected);
  });
}

export async function sendSandboxAccessEmail(transaction: string, email: string) {
  const key = process.env.EDITIONS_SANDBOX_RESEND_KEY;
  const orderUrl = process.env.EDITIONS_SANDBOX_ORDER_URL;
  if (!key || !orderUrl) return false;
  try {
    const url = new URL(orderUrl);
    if (url.protocol !== "https:" || url.pathname !== "/orders") return false;
    url.searchParams.set("order", transaction);
    const href = url.href.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": "editions-sandbox-access/" + transaction,
      },
      body: JSON.stringify({
        from: "Hassaan Editions <" + support + ">",
        to: [email],
        reply_to: support,
        subject: "Your Hassaan Editions test workbook is ready",
        text: "Your Agent Reliability Lab test order is ready. Open " + url.href +
          " and sign in using the email address you used at checkout. Test order: " + transaction +
          ". Paddle provides the billing receipt. For help with the file, reply to this email.",
        html: '<div style="font-family:Arial,sans-serif;color:#241f1a;max-width:520px;margin:auto;padding:20px">' +
          '<p style="color:#8f351b;font-weight:700">Hassaan Editions</p><h1>Your test workbook is ready</h1>' +
          '<p>Open your Agent Reliability Lab test order and sign in with the email you used at checkout.</p>' +
          '<p><a style="display:inline-block;background:#241f1a;color:white;border-radius:22px;padding:12px 18px;text-decoration:none" href="' +
          href + '">Open your test order</a></p><p>Test order: ' + transaction + '</p>' +
          '<p>Paddle provides the billing receipt. Reply to this email if you need help opening the file.</p></div>',
      }),
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
