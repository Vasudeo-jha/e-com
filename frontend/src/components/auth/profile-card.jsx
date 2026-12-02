"use client";

import Link from "next/link";
import { LogOut, MapPin, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { initials, useLogoutAndRedirect } from "@/components/auth/account-menu";
import { useCurrentUser } from "@/hooks/use-auth";
import { routes } from "@/lib/routes";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** Read-only profile of the logged-in user. Editing comes with addresses (Phase 5). */
export function ProfileCard() {
  const { user } = useCurrentUser();
  const logout = useLogoutAndRedirect();
  if (!user) return null; // RequireAuth in the layout shows the skeleton meanwhile

  const rows = [
    ["Name", user.name],
    ["Email", user.email],
    ["Phone", user.phone || "—"],
    ["Member since", dateFormat.format(new Date(user.createdAt))],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
            {initials(user.name)}
          </span>
          <div className="min-w-0">
            <CardTitle className="truncate text-lg">{user.name}</CardTitle>
            <CardDescription className="truncate">{user.email}</CardDescription>
          </div>
          {user.role === "ADMIN" && <Badge className="ml-auto">Admin</Badge>}
        </CardHeader>
        <CardContent>
          <dl className="divide-y">
            {rows.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center">
                <dt className="w-40 shrink-0 text-sm text-muted-foreground">{label}</dt>
                <dd className="text-sm font-medium break-all">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        <Button variant="outline" size="lg" className="h-11 justify-start" nativeButton={false} render={<Link href={routes.orders} />}>
          <Package data-icon="inline-start" />
          My orders
        </Button>
        <Button variant="outline" size="lg" className="h-11 justify-start" nativeButton={false} render={<Link href={routes.addresses} />}>
          <MapPin data-icon="inline-start" />
          Saved addresses
        </Button>
        <Button variant="outline" size="lg" className="h-11 justify-start text-destructive hover:text-destructive" onClick={logout}>
          <LogOut data-icon="inline-start" />
          Log out
        </Button>
      </div>
    </div>
  );
}
