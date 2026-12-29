import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { sameOrigin, verifiedCustomer } from "@/lib/editions-orders";
import { checkoutBinding, checkoutCookie } from "@/lib/paddle-sandbox";

export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  if (!sameOrigin(request)) {
    return Response.json({}, { status: 403, headers });
  }
  const customer = await verifiedCustomer(request);
  if (request.headers.has("authorization") && !customer) {
    return Response.json({}, { status: 401, headers });
  }
  const jar = await cookies();
  let nonce = jar.get(checkoutCookie)?.value;
  if (!nonce || !/^[a-zA-Z0-9_-]{43}$/.test(nonce)) {
    nonce = randomBytes(32).toString("base64url");
    jar.set(checkoutCookie, nonce, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
  }
  return Response.json({ checkout: checkoutBinding(nonce, customer?.id) }, { headers });
}
