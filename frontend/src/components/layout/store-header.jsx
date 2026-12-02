"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useCartStore, selectCartCount } from "@/store/cart-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { AccountMenu, useLogoutAndRedirect } from "@/components/auth/account-menu";
import { useCurrentUser } from "@/hooks/use-auth";
import { siteConfig } from "@/lib/site-config";
import { adminRoutes, routes } from "@/lib/routes";

/**
 * Store header: announcement bar, logo, search, account and cart,
 * plus a category row on desktop and a slide-in menu on mobile.
 * categories: [{ name, slug }]
 */
export function StoreHeader({ categories = [] }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="bg-primary px-4 py-1.5 text-center text-xs font-medium text-primary-foreground sm:text-sm">
        Free shipping on orders over ₹{siteConfig.freeShippingThreshold} · Cash on delivery available
      </div>

      <div className="mx-auto w-full max-w-7xl flex h-16 items-center gap-3 px-4">
        <MobileMenu categories={categories} />

        <Link href={routes.home} className="shrink-0 text-xl font-semibold tracking-tight">
          {siteConfig.name}
        </Link>

        <SearchBar className="mx-auto hidden max-w-xl flex-1 md:flex" />

        <nav className="ml-auto flex items-center gap-1 md:ml-0">
          <AccountMenu />
          <CartButton />
        </nav>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-3 md:hidden">
        <SearchBar />
      </div>

      {categories.length > 0 && (
        <nav aria-label="Categories" className="hidden border-t md:block">
          <ul className="mx-auto w-full max-w-7xl flex items-center gap-6 overflow-x-auto px-4 py-2.5 text-sm">
            <li>
              <Link href={routes.products} className="font-medium hover:text-primary">
                All products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={routes.category(category.slug)}
                  className="whitespace-nowrap text-muted-foreground transition-colors hover:text-primary"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function SearchBar({ className }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <form
      role="search"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const q = query.trim();
        router.push(q ? routes.search(q) : routes.products);
      }}
    >
      <InputGroup className="h-10 rounded-full bg-muted/60">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products, brands and more"
          aria-label="Search products"
        />
      </InputGroup>
    </form>
  );
}

function CartButton() {
  const hydrated = useHydrated();
  const count = useCartStore(selectCartCount);
  const shown = hydrated ? count : 0;

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      aria-label={shown ? `Cart, ${shown} items` : "Cart"}
      nativeButton={false}
      render={<Link href={routes.cart} />}
    >
      <ShoppingBag className="size-5" />
      {shown > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
          {shown > 99 ? "99+" : shown}
        </span>
      )}
    </Button>
  );
}

function MobileMenu({ categories }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { user, isAdmin } = useCurrentUser();
  const logout = useLogoutAndRedirect();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" />}
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle className="text-xl">{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 text-sm">
          <Link href={routes.products} onClick={close} className="rounded-lg px-3 py-2.5 font-medium hover:bg-muted">
            All products
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={routes.category(category.slug)}
              onClick={close}
              className="rounded-lg px-3 py-2.5 hover:bg-muted"
            >
              {category.name}
            </Link>
          ))}
          <Separator className="my-2" />
          {user ? (
            <>
              <p className="px-3 pt-1 pb-2 text-xs text-muted-foreground">
                Signed in as <span className="font-medium text-foreground">{user.name}</span>
              </p>
              {isAdmin && (
                <Link href={adminRoutes.dashboard} onClick={close} className="rounded-lg px-3 py-2.5 hover:bg-muted">
                  Admin dashboard
                </Link>
              )}
              <Link href={routes.orders} onClick={close} className="rounded-lg px-3 py-2.5 hover:bg-muted">
                My orders
              </Link>
              <Link href={routes.account} onClick={close} className="rounded-lg px-3 py-2.5 hover:bg-muted">
                My account
              </Link>
              <button
                type="button"
                onClick={() => {
                  close();
                  logout();
                }}
                className="rounded-lg px-3 py-2.5 text-left text-destructive hover:bg-destructive/10"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href={routes.login} onClick={close} className="rounded-lg px-3 py-2.5 font-medium hover:bg-muted">
                Log in
              </Link>
              <Link href={routes.register} onClick={close} className="rounded-lg px-3 py-2.5 hover:bg-muted">
                Create an account
              </Link>
            </>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
