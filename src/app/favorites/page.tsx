import { Shelf } from "@/components/Shelf";
import { getItems } from "@/lib/shop";
export default async function Page() {
  return (
    <Shelf view="favorites" active={(await getItems()).map((x) => x.href)} />
  );
}
