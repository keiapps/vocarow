import Link from 'next/link';

import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BookWithWordCount } from '@/types/supabase/books';

type Props = {
  book: BookWithWordCount;
};

export function BookCard({ book }: Props) {
  return (
    <Link
      href={`/books/${book.id}`}
      className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <CardTitle className="line-clamp-2 wrap-anywhere leading-normal">{book.title}</CardTitle>
          {book.description && (
            <CardDescription className="line-clamp-2 wrap-anywhere">
              {book.description}
            </CardDescription>
          )}
        </CardHeader>
        <CardFooter className="mt-auto text-sm text-muted-foreground">
          {book.wordCount} {book.wordCount === 1 ? 'word' : 'words'}
        </CardFooter>
      </Card>
    </Link>
  );
}
