"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderTree,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  TicketPercent,
  Users,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { AdminUserMenu } from "./admin-user-menu";
import { adminRoutes } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

const navGroups = [
  {
    label: "Overview",
    items: [{ title: "Dashboard", href: adminRoutes.dashboard, Icon: LayoutDashboard }],
  },
  {
    label: "Catalog",
    items: [
      { title: "Products", href: adminRoutes.products, Icon: Package },
      { title: "Categories", href: adminRoutes.categories, Icon: FolderTree },
    ],
  },
  {
    label: "Sales",
    items: [
      { title: "Orders", href: adminRoutes.orders, Icon: ShoppingCart },
      { title: "Customers", href: adminRoutes.customers, Icon: Users },
      { title: "Coupons", href: adminRoutes.coupons, Icon: TicketPercent },
    ],
  },
  {
    label: "Store",
    items: [{ title: "Settings", href: adminRoutes.settings, Icon: Settings }],
  },
];

export function AdminSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href={adminRoutes.dashboard} />}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
                {siteConfig.name.charAt(0)}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-semibold">{siteConfig.name}</span>
                <span className="text-xs text-muted-foreground">Admin</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* The current URL is request-time data under Cache Components, so the
            highlighted menu streams in; the fallback is the same menu unhighlighted. */}
        <Suspense fallback={<NavGroups pathname={null} />}>
          <ActiveNavGroups />
        </Suspense>
      </SidebarContent>

      <SidebarFooter>
        <AdminUserMenu />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function ActiveNavGroups() {
  return <NavGroups pathname={usePathname()} />;
}

function NavGroups({ pathname }) {
  const isActive = (href) =>
    !!pathname && (pathname === href || pathname.startsWith(`${href}/`));

  return navGroups.map((group) => (
    <SidebarGroup key={group.label}>
      <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {group.items.map(({ title, href, Icon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton tooltip={title} isActive={isActive(href)} render={<Link href={href} />}>
                <Icon />
                <span>{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  ));
}
