import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Settings" };

export default function AdminSettingsPage() {
  return (
    <>
      <PageHeader title="Store settings" />
      <ComingSoon title="Store settings" description="Store name, logo, contact details, shipping, tax and social links." phase={7} />
    </>
  );
}
