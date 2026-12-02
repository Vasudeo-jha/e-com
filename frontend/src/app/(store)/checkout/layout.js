import { RequireAuth } from "@/components/auth/require-auth";
import { StorePageSkeleton } from "@/components/layout/store-page-skeleton";

// Logged-in customers only (src/proxy.js redirects guests before this renders).
export default function CheckoutLayout({ children }) {
  return <RequireAuth fallback={<StorePageSkeleton />}>{children}</RequireAuth>;
}
