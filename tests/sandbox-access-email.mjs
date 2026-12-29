import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { sendSandboxAccessEmail, verifiedPaddleNotification } from "../src/lib/sandbox-access-email.ts";

const now = 1798620000000;
const ts = now / 1000;
const body = '{"event_type":"transaction.completed"}';
const key = "test_webhook_secret";
const signature = createHmac("sha256", key).update(ts + ":" + body).digest("hex");
const header = "ts=" + ts + ";h1=" + signature;
assert.equal(verifiedPaddleNotification(body, header, key, now), true);
assert.equal(verifiedPaddleNotification(body + " ", header, key, now), false);
assert.equal(verifiedPaddleNotification(body, header, key, now + 8000), false);
assert.equal(verifiedPaddleNotification(body, null, key, now), false);

const transaction = "txn_" + "a".repeat(26);
assert.equal(await sendSandboxAccessEmail(transaction, "reader@example.com"), false);
process.env.EDITIONS_SANDBOX_RESEND_KEY = "fixture";
process.env.EDITIONS_SANDBOX_ORDER_URL = "https://example.com/orders?_vercel_share=fixture";
globalThis.fetch = async (url, request) => {
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(request.headers["Idempotency-Key"], "editions-sandbox-access/" + transaction);
  const message = JSON.parse(request.body);
  assert.deepEqual(message.to, ["reader@example.com"]);
  assert.equal(message.reply_to, "store@muhammadhassaankhan.com");
  assert.ok(message.text.includes("&order=" + transaction));
  assert.ok(message.html.includes("&amp;order=" + transaction));
  return Response.json({ id: "fixture" });
};
assert.equal(await sendSandboxAccessEmail(transaction, "reader@example.com"), true);
console.log("Sandbox signature checks and email payload passed.");
