import { StoreHeader } from "@/components/layout/store-header";
import { StoreFooter } from "@/components/layout/store-footer";
import { categories } from "@/lib/mock/catalog";

// Customer-facing layout (header + footer). The admin dashboard gets its own layout.
export default function StoreLayout({ children }) {
  const navCategories = categories.map(({ name, slug }) => ({ name, slug }));

  return (
    <>
      <StoreHeader categories={navCategories} />
      <main className="flex-1">{children}</main>
      <StoreFooter categories={navCategories} />
    </>
  );
}
