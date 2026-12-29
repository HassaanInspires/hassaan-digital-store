import { createHash } from "node:crypto";

export const sandboxPrice = "pri_01maymctr60dmw8aek4cjwsp55";
export const checkoutCookie = "__Host-he-paddle-sandbox";
export const checkoutToken = "test_0850dd358858ce250ab88424468";

export function verificationKey() {
  const key = process.env.PADDLE_SANDBOX_VERIFY_KEY;
  return key?.includes("_sdbx") ? key : undefined;
}

export function checkoutBinding(nonce: string, accountId?: string) {
  const binding = createHash("sha256").update(nonce);
  if (accountId) binding.update("\u0000").update(accountId);
  return binding.digest("base64url");
}

type Transaction = {
  id?: string;
  customer?: { email?: string };
  status?: string;
  custom_data?: { editions_checkout?: string };
  items?: Array<{ price?: { id?: string }; quantity?: number }>;
  details?: { totals?: { total?: string } };
  adjustments?: Array<{ action?: string; status?: string }>;
};

export type Result = "confirmed" | "pending" | "denied" | "unavailable";

export async function verifySandboxOrder(
  transactionId: string,
  nonce: string | null,
  accountId?: string,
  allowGuest = false,
  recoveryEmail?: string,
): Promise<Result> {
  const key = verificationKey();
  if (!key) return "unavailable";
  if (!/^txn_[a-z0-9]{26}$/.test(transactionId) || (nonce !== null && !/^[a-zA-Z0-9_-]{43}$/.test(nonce))) {
    return "denied";
  }

  try {
    const response = await fetch(
      "https://sandbox-api.paddle.com/transactions/" + transactionId + (recoveryEmail ? "?include=adjustments,customer" : "?include=adjustments"),
      {
        headers: { Authorization: "Bearer " + key },
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(7000),
      },
    );
    if (response.status === 404) return "denied";
    if (!response.ok) return "unavailable";
    const { data } = (await response.json()) as { data?: Transaction };

    const binding = data?.custom_data?.editions_checkout;
    const matchesCheckout = nonce === null ||
      binding === checkoutBinding(nonce, accountId) ||
      (allowGuest && binding === checkoutBinding(nonce));

    if (
      !data ||
      data.id !== transactionId ||
      !matchesCheckout ||
      (recoveryEmail && (!binding || data.customer?.email?.trim().toLowerCase() !== recoveryEmail)) ||
      data.items?.length !== 1 ||
      data.items[0].price?.id !== sandboxPrice ||
      data.items[0].quantity !== 1
    ) return "denied";

    if (
      data.adjustments?.some(
        (adjustment) =>
          adjustment.status === "approved" &&
          (adjustment.action === "refund" || adjustment.action === "chargeback"),
      )
    ) return "denied";

    if (data.status === "paid") return "pending";
    if (data.status !== "completed" || Number(data.details?.totals?.total) <= 0 ||
        !Number.isFinite(Number(data.details?.totals?.total))) {
      return "denied";
    }
    return "confirmed";
  } catch {
    return "unavailable";
  }
}
