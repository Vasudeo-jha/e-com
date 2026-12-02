import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Add product" };

export default function AdminNewProductPage() {
  return (
    <>
      <PageHeader title="Add product" />
      <ComingSoon title="Add product" description="Details, price, discount, stock, images and size/colour variants." phase={3} />
    </>
  );
}
