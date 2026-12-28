import { redirect, notFound } from "next/navigation";
import { getItems } from "@/lib/shop";
export default async function Product({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = (await getItems()).find((p) => p.slug === slug);
  if (!item) notFound();
  redirect(item.href);
}
