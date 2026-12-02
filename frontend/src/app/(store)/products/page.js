import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "All products" };

export default function ProductsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="All products" />
      <ComingSoon title="All products" description="Search, filter by category and price, sort and paginate." phase={4} />
    </div>
  );
}
