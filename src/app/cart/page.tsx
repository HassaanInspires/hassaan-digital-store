import ClosedSales from "@/components/ClosedSales";
import { Shelf } from "@/components/Shelf";
import { getItems } from "@/lib/shop";
export default async function Page() {
  if (process.env.VERCEL_ENV === "production") return <ClosedSales />;
  return <Shelf view="cart" active={(await getItems()).map((x) => x.href)} />;
}
