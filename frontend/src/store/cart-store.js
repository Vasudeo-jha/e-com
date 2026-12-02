"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

// Guest cart kept in localStorage. In Phase 5 a logged-in user's cart moves
// to the backend (/cart) and this store syncs with it. Prices here are for
// display only; the backend always recalculates totals at checkout.
export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === product.id ? { ...i, quantity: i.quantity + quantity } : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.image,
                price: product.price,
                discountPrice: product.discountPrice,
                quantity,
              },
            ],
          };
        }),

      clear: () => set({ items: [] }),
    }),
    { name: "cart" }
  )
);

export const selectCartCount = (state) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);
