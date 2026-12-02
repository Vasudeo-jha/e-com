"use client";

import Link from "next/link";
import { ChevronsUpDown, ExternalLink, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { initials, useLogoutAndRedirect } from "@/components/auth/account-menu";
import { useCurrentUser } from "@/hooks/use-auth";
import { routes } from "@/lib/routes";

/** Signed-in admin at the bottom of the sidebar, with "View store" and "Log out". */
export function AdminUserMenu() {
  const { user } = useCurrentUser();
  const logout = useLogoutAndRedirect();

  if (!user) {
    return <Skeleton className="h-12 w-full rounded-lg" />;
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" tooltip={user.name} />}>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
              {initials(user.name)}
            </span>
            <span className="flex min-w-0 flex-1 flex-col text-left leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs text-muted-foreground">{user.email}</span>
            </span>
            <ChevronsUpDown className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Signed in as admin</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuItem render={<Link href={routes.home} target="_blank" rel="noopener noreferrer" />}>
              <ExternalLink />
              View store
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={logout}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
