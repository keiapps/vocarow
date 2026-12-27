import { Main } from '@/components/main';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const WORD_COUNT = 5;

export default function BookLoading() {
  return (
    <Main>
      <div role="status" aria-label="Loading" className="mx-auto w-full max-w-5xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="size-9" />
        </div>
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="grid gap-2">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-16" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-9 w-28" />
          </div>
        </div>
        <div className="grid gap-2">
          {Array.from({ length: WORD_COUNT }, (_, index) => (
            <Card key={index} className="py-4">
              <CardContent className="grid gap-2 sm:grid-cols-[1fr_2fr] sm:gap-6">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-5 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Main>
  );
}
