import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { checkoutCookie, verifySandboxOrder } from "@/lib/paddle-sandbox";

export async function GET(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  const jar = await cookies();
  const nonce = jar.get(checkoutCookie)?.value ?? "";
  const transaction = new URL(request.url).searchParams.get("transaction") ?? "";
  const result = await verifySandboxOrder(transaction, nonce);

  if (result !== "confirmed") {
    const status = result === "pending" ? 409 : result === "unavailable" ? 503 : 403;
    return Response.json({ status: result }, { status, headers });
  }

  const zip = await readFile(path.join(process.cwd(), "src/assets/workbook-sandbox.zip"));
  return new Response(new Uint8Array(zip), {
    headers: {
      ...headers,
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="Agent-Reliability-Lab-Sandbox.zip"',
    },
  });
}
