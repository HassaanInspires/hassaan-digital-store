import { SandboxOrders } from "@/components/SandboxOrders";

export const metadata = { title: "Store administration · Hassaan Editions" };

export default function AdminPage() {
  return (
    <main className="paper copy">
      <small>Hassaan Editions</small>
      <h1>Sandbox order administration</h1>
      <p>Test purchases and their store access.</p>
      <SandboxOrders owner />
    </main>
  );
}
