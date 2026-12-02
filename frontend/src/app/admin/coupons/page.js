import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Coupons" };

export default function AdminCouponsPage() {
  return (
    <>
      <PageHeader title="Coupons" />
      <ComingSoon title="Coupons" description="Percentage and fixed discounts, minimum order, expiry and usage limits." phase={7} />
    </>
  );
}
