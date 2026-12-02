"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-auth";
import { loginUrl } from "@/lib/redirects";
import { routes } from "@/lib/routes";

/**
 * Renders children only for a logged-in user (and, with role="ADMIN", only for
 * admins). Others are redirected: guests to /login?next=…, wrong role to home.
 *
 * src/proxy.js already redirects most of these on the server; this catches the
 * cases it can't see (expired access token, account blocked, forged cookie).
 */
export function RequireAuth({ role, fallback = <AuthSkeleton />, children }) {
  const router = useRouter();
  const { user, isLoading } = useCurrentUser();
  const allowed = !!user && (!role || user.role === role);

  useEffect(() => {
    if (isLoading || allowed) return;
    const here = window.location.pathname + window.location.search;
    router.replace(user ? routes.home : loginUrl(here));
  }, [isLoading, allowed, user, router]);

  return allowed ? children : fallback;
}

function AuthSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-9 w-48" />
      <Skeleton className="h-64 w-full rounded-2xl" />
    </div>
  );
}
