import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Orders" };

export default function AdminOrdersPage() {
  return (
    <>
      <PageHeader title="Orders" />
      <ComingSoon title="Orders" description="All orders with status and payment filters." phase={6} />
    </>
  );
}
