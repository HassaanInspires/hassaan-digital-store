import ClosedSales from "@/components/ClosedSales";
import SandboxReview from "./SandboxReview";
export default function Page() {
  return process.env.VERCEL_ENV === "production" ? (
    <ClosedSales />
  ) : (
    <SandboxReview />
  );
}
