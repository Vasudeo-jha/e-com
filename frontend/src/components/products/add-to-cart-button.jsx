"use client";

import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";

export function AddToCartButton({ product, className }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Button
      type="button"
      size="lg"
      className={["h-10 w-full rounded-full shadow-md", className ?? ""].join(" ")}
      onClick={() => {
        addItem(product);
        toast.success("Added to cart", { description: product.name });
      }}
    >
      <ShoppingBag data-icon="inline-start" />
      Add to cart
    </Button>
  );
}
