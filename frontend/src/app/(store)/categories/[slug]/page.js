import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Category" };

export default function CategoryPage({ params }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="Category" />
      <Suspense fallback={<Skeleton className="h-80 rounded-2xl" />}>
        {params.then(({ slug }) => (
          <ComingSoon title={`Category: ${slug}`} description="Products in this category with filters and sorting." phase={4} />
        ))}
      </Suspense>
    </div>
  );
}
