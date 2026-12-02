import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "My orders" };

export default function MyOrdersPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="My orders" />
      <ComingSoon title="My orders" description="Your order history and status." phase={6} />
    </div>
  );
}
