import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <ComingSoon title="Dashboard" description="Revenue, orders, products, customers, pending orders and sales charts." phase={7} />
    </>
  );
}
