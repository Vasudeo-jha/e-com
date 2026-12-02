import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Customer details" };

export default function AdminCustomerDetailsPage({ params }) {
  return (
    <>
      <PageHeader title="Customer details" />
      <Suspense fallback={<Skeleton className="h-80 rounded-2xl" />}>
        {params.then(({ id }) => (
          <ComingSoon title={`Customer details: ${id}`} description="Profile, addresses and order history." phase={7} />
        ))}
      </Suspense>
    </>
  );
}
