import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Customers" };

export default function AdminCustomersPage() {
  return (
    <>
      <PageHeader title="Customers" />
      <ComingSoon title="Customers" description="Everyone who has registered." phase={7} />
    </>
  );
}
