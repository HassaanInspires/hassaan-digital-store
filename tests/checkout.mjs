import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
async function route(path) {
  const code = readFileSync(
    "src/app/api/" + path + "/route.ts",
    "utf8",
  ).replace(/^import .*supabase.*$/gm, "");
  return import(
    "data:text/javascript;base64," +
      Buffer.from(stripTypeScriptTypes(code)).toString("base64")
  );
}
process.env.VERCEL_ENV = "preview";
let row = { title: "Agent Reliability Lab", price: 9 };
globalThis.supabase = {
  from() {
    return this;
  },
  select() {
    return this;
  },
  eq() {
    return this;
  },
  abortSignal() {
    return this;
  },
  maybeSingle() {
    return { data: row };
  },
};
const { GET } = await route("checkout");
const get = (slug = "agent-reliability-lab") =>
  GET(new Request("https://example.org/?slug=" + slug));
for (const slug of ["", "seven-cups", "fake", "agent-reliability-lab&slug=x"])
  assert.equal((await get(slug)).status, 404);
const { url: destination, test } = await (await get()).json();
assert.equal(test, true);
assert.equal(
  new URL(destination).hostname,
  "muhammadhassaankhan.lemonsqueezy.com",
);
row.price = 1;
assert.equal((await get()).status, 404);
row.price = 9;
process.env.VERCEL_ENV = "production";
assert.equal((await get()).status, 404);
process.env.VERCEL_ENV = "preview";
const { POST } = await route("webhooks/lemonsqueezy");
const payload = {
  meta: { event_name: "order_created" },
  data: {
    id: "4",
    type: "orders",
    attributes: {
      test_mode: true,
      store_id: 1,
      status: "paid",
      total_usd: 900,
      user_email: "example@example.org",
      first_order_item: { product_id: 1543190, variant_id: 1 },
    },
  },
};
async function post(
  expected,
  body = JSON.stringify(payload),
  sig = createHmac("sha256", "fixture").update(body).digest("hex"),
) {
  const r = await POST(
    new Request("https://example.org/", {
      method: "POST",
      body,
      headers: { "x-signature": sig },
    }),
  );
  assert.equal(r.status, expected);
}
delete process.env.ESTORE_TEST_WEBHOOK_SECRET;
await post(503);
Object.assign(process.env, {
  ESTORE_TEST_WEBHOOK_SECRET: "fixture",
  ESTORE_SERVICE_ROLE_KEY: "fixture",
  ESTORE_TEST_STORE_ID: "1",
});
await post(401, "{}", "0".repeat(64));
await post(400, "{");
await post(413, "x".repeat(131073));
const a = payload.data.attributes;
a.test_mode = false;
await post(403);
a.test_mode = true;
a.store_id = 2;
await post(403);
a.store_id = 1;
globalThis.url = "fixture";
let saved;
globalThis.createClient = () => ({
  from() {
    return this;
  },
  upsert(row) {
    saved ??= row;
    return {};
  },
  update(row) {
    if (saved.status !== "refunded") saved.status = row.status;
    return this;
  },
  eq() {
    return this;
  },
  neq() {
    return {};
  },
});
await post(204);
assert.equal(saved.total_usd, 9);
payload.meta.event_name = "order_refunded";
a.status = "refunded";
await post(204);
payload.meta.event_name = "order_created";
a.status = "paid";
await post(204);
assert.equal(saved.status, "refunded");
console.log("Sandbox checkout and signed webhook fixtures passed");
