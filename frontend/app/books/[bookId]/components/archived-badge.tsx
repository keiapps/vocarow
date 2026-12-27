import { Archive } from 'lucide-react';

export function ArchivedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
      <Archive className="size-3" />
      Archived
    </span>
  );
}
