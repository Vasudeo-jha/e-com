import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Categories" };

export default function AdminCategoriesPage() {
  return (
    <>
      <PageHeader title="Categories" />
      <ComingSoon title="Categories" description="Add, edit, enable/disable and delete categories and sub-categories." phase={3} />
    </>
  );
}
