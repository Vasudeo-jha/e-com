import { ComingSoon } from "@/components/common/coming-soon";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Addresses" };

export default function AddressesPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="Saved addresses" />
      <ComingSoon title="Saved addresses" description="Add, edit and choose a default delivery address." phase={5} />
    </div>
  );
}
