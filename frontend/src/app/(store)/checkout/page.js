import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="Checkout" />
      <ComingSoon title="Checkout" description="Delivery address, order summary and payment method (COD / online)." phase={5} />
    </div>
  );
}
