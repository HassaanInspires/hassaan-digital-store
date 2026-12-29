import { SandboxOrders } from "@/components/SandboxOrders";
import { Shelf } from "@/components/Shelf";
import { getItems } from "@/lib/shop";
export default async function Page() {
  return (
    <>
      <Shelf view="library" active={(await getItems()).map((x) => x.href)} />
      <section className="paper copy scroll-mt-6" id="test-purchases"><h2>My test purchases</h2>
        <p>Download a file again here while the order is active. If an order is missing, find it with the email used at checkout.</p>
        <SandboxOrders /></section>
    </>
  );
}
