import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { routes } from "@/lib/routes";

// Login / register: no store header or footer, just a centered card.
export default function AuthLayout({ children }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 bg-muted/40 px-4 py-12">
      <Link href={routes.home} className="text-2xl font-semibold tracking-tight">
        {siteConfig.name}
      </Link>
      <div className="w-full max-w-md rounded-3xl border bg-card p-6 shadow-sm sm:p-8">{children}</div>
      <Link href={routes.home} className="text-sm text-muted-foreground hover:text-primary">
        ← Back to store
      </Link>
    </main>
  );
}
