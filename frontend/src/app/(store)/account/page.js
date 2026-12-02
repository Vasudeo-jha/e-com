import { PageHeader } from "@/components/layout/page-header";
import { ProfileCard } from "@/components/auth/profile-card";

export const metadata = { title: "My account" };

export default function AccountPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
      <PageHeader title="My account" description="Your profile and account details." />
      <ProfileCard />
    </div>
  );
}
