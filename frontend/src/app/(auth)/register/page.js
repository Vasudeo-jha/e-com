import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = { title: "Create account" };

// The form reads ?next= from the URL (request-time data), so it renders inside Suspense.
export default function RegisterPage() {
  return (
    <Suspense fallback={<Skeleton className="h-[34rem] rounded-2xl" />}>
      <RegisterForm />
    </Suspense>
  );
}
