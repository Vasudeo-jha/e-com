import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { RequireAuth } from "@/components/auth/require-auth";
import { siteConfig } from "@/lib/site-config";

// Admin dashboard shell: collapsible sidebar + top bar. Completely separate
// from the customer website layout in (store)/.
// Access: ADMIN role only — src/proxy.js redirects before render, RequireAuth
// re-checks on the client, and every /api/v1/admin route checks on the server.
export const metadata = {
  title: { default: "Admin", template: `%s · Admin · ${siteConfig.name}` },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-5" />
          <span className="text-sm font-medium text-muted-foreground">Admin dashboard</span>
        </header>
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <RequireAuth role="ADMIN">{children}</RequireAuth>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
