import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";
import { adminRoutes } from "@/lib/routes";

export const metadata = { title: "Products" };

export default function AdminProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        actions={
          <Button nativeButton={false} render={<Link href={adminRoutes.newProduct} />}>
            <Plus data-icon="inline-start" />
            Add product
          </Button>
        }
      />
      <ComingSoon title="Products" description="Search, filter and manage every product." phase={3} />
    </>
  );
}
