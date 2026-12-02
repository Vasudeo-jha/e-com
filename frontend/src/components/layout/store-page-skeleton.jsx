import { Skeleton } from "@/components/ui/skeleton";

/** Loading placeholder sized like a store page (used while auth is checked). */
export function StorePageSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:py-10" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-9 w-56" />
      <Skeleton className="h-80 w-full rounded-2xl" />
    </div>
  );
}
