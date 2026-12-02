import { Construction } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

/**
 * Temporary body for pages whose route exists but whose feature is built in a
 * later phase. Replace the whole page content when you build it.
 */
export function ComingSoon({ title, description, phase, children }) {
  return (
    <Empty className="min-h-80 rounded-2xl border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Construction />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {(phase || children) && (
        <EmptyContent>
          {phase && <Badge variant="secondary">Coming in Phase {phase}</Badge>}
          {children}
        </EmptyContent>
      )}
    </Empty>
  );
}
