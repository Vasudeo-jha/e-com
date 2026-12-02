import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = { title: "Log in" };

// The form reads ?next= from the URL (request-time data), so it renders inside Suspense.
export default function LoginPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 rounded-2xl" />}>
      <LoginForm />
    </Suspense>
  );
}
