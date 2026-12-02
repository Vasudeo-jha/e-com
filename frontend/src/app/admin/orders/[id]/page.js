import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Order details" };

export default function AdminOrderDetailsPage({ params }) {
  return (
    <>
      <PageHeader title="Order details" />
      <Suspense fallback={<Skeleton className="h-80 rounded-2xl" />}>
        {params.then(({ id }) => (
          <ComingSoon title={`Order details: ${id}`} description="Update order and payment status, cancel or refund." phase={6} />
        ))}
      </Suspense>
    </>
  );
}
