import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { checkoutBinding, sandboxPrice, verifySandboxOrder } from "../src/lib/paddle-sandbox.ts";

const nonce = randomBytes(32).toString("base64url");
const id = "txn_" + "a".repeat(26);
const transaction = {
  id,
  status: "completed",
  custom_data: { editions_checkout: checkoutBinding(nonce) },
  items: [{ price: { id: sandboxPrice }, quantity: 1 }],
  details: { totals: { total: "900" } },
  customer: { email: " Buyer@Example.com " },
};

process.env.PADDLE_SANDBOX_VERIFY_KEY = "pdl_live_unused";
assert.equal(await verifySandboxOrder(id, nonce), "unavailable");
process.env.PADDLE_SANDBOX_VERIFY_KEY = "pdl_sdbx_test_fixture";

let calls = 0;
globalThis.fetch = async (request, options) => {
  assert.ok([ "", ",customer" ].some((include) => request === "https://sandbox-api.paddle.com/transactions/" + id + "?include=adjustments" + include));
  assert.equal(options.headers.Authorization, "Bearer pdl_sdbx_test_fixture");
  calls++;
  return Response.json({ data: transaction });
};

assert.equal(await verifySandboxOrder("wrong-id", nonce), "denied");
assert.equal(await verifySandboxOrder(id, "wrong-cookie"), "denied");
assert.equal(calls, 0);
assert.equal(await verifySandboxOrder(id, nonce), "confirmed");
const account = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const other = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
assert.equal(await verifySandboxOrder(id, nonce, account), "denied");
assert.equal(await verifySandboxOrder(id, nonce, account, true), "confirmed");
transaction.custom_data.editions_checkout = checkoutBinding(nonce, account);
assert.equal(await verifySandboxOrder(id, nonce, account), "confirmed");
assert.equal(await verifySandboxOrder(id, nonce, other, true), "denied");
assert.equal(await verifySandboxOrder(id, nonce), "denied");
transaction.custom_data.editions_checkout = checkoutBinding(nonce);
assert.equal(await verifySandboxOrder(id, null), "confirmed");
assert.equal(await verifySandboxOrder(id, null, undefined, false, "buyer@example.com"), "confirmed");
assert.equal(await verifySandboxOrder(id, null, undefined, false, "other@example.com"), "denied");
const binding = transaction.custom_data.editions_checkout;
delete transaction.custom_data.editions_checkout;
assert.equal(await verifySandboxOrder(id, null, undefined, false, "buyer@example.com"), "denied");
transaction.custom_data.editions_checkout = binding;
assert.equal(await verifySandboxOrder(id, randomBytes(32).toString("base64url")), "denied");
transaction.status = "paid";
assert.equal(await verifySandboxOrder(id, nonce), "pending");
transaction.status = "completed";
transaction.items[0].price.id = "pri_wrong";
assert.equal(await verifySandboxOrder(id, nonce), "denied");
transaction.items[0].price.id = sandboxPrice;
transaction.adjustments = [{ action: "refund", status: "approved" }];
assert.equal(await verifySandboxOrder(id, nonce), "denied");
assert.equal(await verifySandboxOrder(id, null, undefined, false, "buyer@example.com"), "denied");
delete transaction.adjustments;
transaction.details.totals.total = "0";
assert.equal(await verifySandboxOrder(id, nonce), "denied");
console.log("Sandbox download authorization checks passed.");
