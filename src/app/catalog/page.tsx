import { Shop } from "@/components/Shop";
import { getItems } from "@/lib/shop";

export default async function Catalog() {
  return <Shop items={await getItems()} showTestPurchase={process.env.VERCEL_ENV === "preview"} />;
}
