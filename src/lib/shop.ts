import { supabase } from "./supabase";
import { items } from "./items";
import { cache } from "react";
export type Item = (typeof items)[number];
export const getItems = cache(async () => {
  const { data } = await supabase
    .from("products")
    .select("slug,title,price")
    .eq("is_active", true)
    .abortSignal(AbortSignal.timeout(5000));
  if (!data) return items;
  return items.flatMap((item) => {
    const row = data.find((p) => p.slug === item.slug);
    return row && Number(row.price) === item.price
      ? [{ ...item, title: row.title }]
      : [];
  });
});
