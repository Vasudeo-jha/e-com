"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * false during server render and hydration, true afterwards.
 * Use it before showing values that only exist in the browser
 * (localStorage cart count, etc.) to avoid hydration mismatches.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
