"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Package, User, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrentUser, useLogout } from "@/hooks/use-auth";
import { adminRoutes, routes } from "@/lib/routes";

/** Header account button: "Log in" link for guests, a menu for logged-in users. */
export function AccountMenu() {
  const { user, isAdmin } = useCurrentUser();
  const logout = useLogoutAndRedirect();

  if (!user) {
    return (
      <Button variant="ghost" size="icon" aria-label="Log in" nativeButton={false} render={<Link href={routes.login} />}>
        <User className="size-5" />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={`Account menu for ${user.name}`} />}
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {initials(user.name)}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col">
            <span className="truncate font-medium text-foreground">{user.name}</span>
            <span className="truncate text-xs font-normal">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {isAdmin && (
          <DropdownMenuItem render={<Link href={adminRoutes.dashboard} />}>
            <LayoutDashboard />
            Admin dashboard
          </DropdownMenuItem>
        )}
        <DropdownMenuItem render={<Link href={routes.account} />}>
          <UserRound />
          My account
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href={routes.orders} />}>
          <Package />
          My orders
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={logout}>
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Returns a function that logs out, shows a toast and goes to the home page. */
export function useLogoutAndRedirect() {
  const router = useRouter();
  const logout = useLogout();
  return () =>
    logout.mutate(undefined, {
      onSuccess: () => toast.success("You've been logged out"),
      onSettled: () => {
        router.replace(routes.home);
        router.refresh();
      },
    });
}

export function initials(name = "") {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "?"
  );
}
