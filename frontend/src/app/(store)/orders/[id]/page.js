import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Order details" };

export default function OrderDetailsPage({ params }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="Order details" />
      <Suspense fallback={<Skeleton className="h-80 rounded-2xl" />}>
        {params.then(({ id }) => (
          <ComingSoon title={`Order details: ${id}`} description="Items, payment, delivery address and status tracking. Cancel if allowed." phase={6} />
        ))}
      </Suspense>
    </div>
  );
}
