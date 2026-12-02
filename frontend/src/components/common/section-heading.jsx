import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Section title with optional subtitle and a "View all" link on the right. */
export function SectionHeading({ title, subtitle, href, linkLabel = "View all", children }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground sm:text-base">{subtitle}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {children}
        {href && (
          <Link
            href={href}
            className="group inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {linkLabel}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
