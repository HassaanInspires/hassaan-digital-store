import ClosedSales from "@/components/ClosedSales";
import SandboxReview from "./SandboxReview";
export default function Page() {
  return process.env.NODE_ENV !== "development" ? (
    <ClosedSales />
  ) : (
    <SandboxReview />
  );
}
