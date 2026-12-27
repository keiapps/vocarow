import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

import { getBookWithWords, updateWordMemorized } from '@/app/books/[bookId]/action';
import { AppLink } from '@/components/app-link';
import { Main } from '@/components/main';
import { ThemeToggle } from '@/components/theme-toggle';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Flashcards } from './components/flashcards';

type Props = {
  params: Promise<{ bookId: string }>;
};

/**
 * Flashcards page
 */
export default async function FlashcardsPage({ params }: Props) {
  const { bookId } = await params;
  const book = await getBookWithWords(bookId);

  if (!book) notFound();

  // Archived words are not studied
  const words = book.words.filter(({ isArchived }) => !isArchived);

  return (
    <Main>
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <AppLink
            href={`/books/${book.id}`}
            className="inline-flex items-center gap-1 text-sm text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to book
          </AppLink>
          <ThemeToggle />
        </div>
        <h1 className="mb-6 text-2xl font-bold wrap-anywhere">{book.title}</h1>
        {words.length === 0 ? (
          <Card>
            <CardHeader className="text-center">
              <CardTitle>No words yet</CardTitle>
              <CardDescription>Add words to this book to study them.</CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <Flashcards words={words} action={updateWordMemorized} />
        )}
      </div>
    </Main>
  );
}
