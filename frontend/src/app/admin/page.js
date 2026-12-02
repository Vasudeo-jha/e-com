import { redirect } from "next/navigation";
import { adminRoutes } from "@/lib/routes";

// /admin → /admin/dashboard
export default function AdminIndexPage() {
  redirect(adminRoutes.dashboard);
}
