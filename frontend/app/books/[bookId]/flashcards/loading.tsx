import { Main } from '@/components/main';
import { Skeleton } from '@/components/ui/skeleton';

export default function FlashcardsLoading() {
  return (
    <Main>
      <div role="status" aria-label="Loading" className="mx-auto w-full max-w-2xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="size-9" />
        </div>
        <Skeleton className="mb-6 h-8 w-56" />
        <div className="grid gap-4">
          <div className="flex items-center justify-between gap-4">
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-8 w-24" />
          </div>
          <Skeleton className="h-1.5 w-full rounded-full" />
          <div className="flex h-80 items-center justify-center rounded-xl border bg-card shadow-sm sm:h-96">
            <Skeleton className="h-9 w-48" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="size-9" />
            <div className="flex gap-2">
              <Skeleton className="h-9 w-28" />
              <Skeleton className="h-9 w-24" />
            </div>
            <Skeleton className="size-9" />
          </div>
        </div>
      </div>
    </Main>
  );
}
