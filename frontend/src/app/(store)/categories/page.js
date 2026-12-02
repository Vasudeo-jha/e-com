import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="All categories" />
      <ComingSoon title="All categories" description="Every active category with its image." phase={4} />
    </div>
  );
}
