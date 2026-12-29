import { SandboxOrders } from "@/components/SandboxOrders";

export const metadata = { title: "Store administration · Hassaan Editions" };

export default function AdminPage() {
  return (
    <main className="paper copy">
      <small>Hassaan Editions</small>
      <h1>Sandbox order administration</h1>
      <p>Review saved test orders, pause access, or restore access for a confirmed order. Billing refunds are managed in Paddle.</p>
      <SandboxOrders owner />
    </main>
  );
}
