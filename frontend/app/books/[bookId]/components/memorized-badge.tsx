import { Check } from 'lucide-react';

export function MemorizedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
      <Check className="size-3" />
      Memorized
    </span>
  );
}
