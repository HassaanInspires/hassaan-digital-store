import { orderJson } from "@/lib/editions-orders";
import { sendSandboxAccessEmail, verifiedPaddleNotification } from "@/lib/sandbox-access-email";
import { verifySandboxOrder } from "@/lib/paddle-sandbox";

export async function POST(request: Request) {
  const secret = process.env.PADDLE_SANDBOX_NOTIFICATION_SECRET;
  const recipient = process.env.EDITIONS_SANDBOX_EMAIL_TO?.trim().toLowerCase();
  if (process.env.VERCEL_ENV !== "preview" || !secret || !recipient) {
    return orderJson({ error: "Test notifications are unavailable." }, 503);
  }

  const body = await request.text();
  if (!verifiedPaddleNotification(body, request.headers.get("Paddle-Signature"), secret)) {
    return orderJson({ error: "Invalid notification." }, 401);
  }

  let event: { event_type?: string; data?: { id?: string } } | null;
  try {
    event = JSON.parse(body);
  } catch {
    return orderJson({ error: "Invalid notification." }, 400);
  }
  if (event?.event_type !== "transaction.completed") return orderJson({ ignored: true });
  const transaction = event?.data?.id;
  if (typeof transaction !== "string" || !/^txn_[a-z0-9]{26}$/.test(transaction)) {
    return orderJson({ error: "Invalid transaction reference." }, 400);
  }

  const payment = await verifySandboxOrder(transaction, null, undefined, false, recipient);
  if (payment === "unavailable" || payment === "pending") return orderJson({ retry: true }, 503);
  if (payment !== "confirmed") return orderJson({ ignored: true });

  const sent = await sendSandboxAccessEmail(transaction, recipient);
  return sent ? orderJson({ accepted: true }) : orderJson({ retry: true }, 503);
}
