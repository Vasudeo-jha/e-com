import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="Your cart" />
      <ComingSoon title="Your cart" description="Update quantities, apply a coupon and see the final amount." phase={5} />
    </div>
  );
}
