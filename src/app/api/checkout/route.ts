import { supabase } from "@/lib/supabase";
// A dedicated sandbox link. Never infer price, mode or destination from a client request.
const checkout =
  "https://muhammadhassaankhan.lemonsqueezy.com/checkout/buy/5f5e880a-9310-4dd0-9426-29a63ea0cd3f";
export async function GET(request: Request) {
  const slugs = new URL(request.url).searchParams.getAll("slug");
  const closed = (status = 404) =>
    Response.json(
      { available: false },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  if (
    slugs.length !== 1 ||
    slugs[0] !== "agent-reliability-lab" ||
    process.env.VERCEL_ENV === "production"
  )
    return closed();
  try {
    const { data, error } = await supabase
      .from("products")
      .select("title,price")
      .eq("slug", slugs[0])
      .eq("is_active", true)
      .abortSignal(AbortSignal.timeout(8000))
      .maybeSingle();
    if (error) return closed(503);
    if (
      !data ||
      data.title !== "Agent Reliability Lab" ||
      Number(data.price) !== 9
    )
      return closed();
    return Response.json(
      { url: checkout + "?embed=1", test: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return closed(503);
  }
}
