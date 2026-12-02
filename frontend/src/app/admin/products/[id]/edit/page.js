import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Edit product" };

export default function AdminEditProductPage({ params }) {
  return (
    <>
      <PageHeader title="Edit product" />
      <Suspense fallback={<Skeleton className="h-80 rounded-2xl" />}>
        {params.then(({ id }) => (
          <ComingSoon title={`Edit product: ${id}`} description="Update details, images, variants and status." phase={3} />
        ))}
      </Suspense>
    </>
  );
}
