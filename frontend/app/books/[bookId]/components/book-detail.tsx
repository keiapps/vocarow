import { ArrowLeft, GalleryVertical } from 'lucide-react';
import Link from 'next/link';

import { BookFormAction } from '@/app/books/components/book-form-dialog';
import { AppLink } from '@/components/app-link';
import { DeleteAction } from '@/components/delete-dialog-content';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookWithWords } from '@/types/supabase/books';

import { WordFormState } from '../type';
import { CreateWord } from './create-word';
import { DeleteBook } from './delete-book';
import { EditBook } from './edit-book';
import { FlashcardSettings } from './flashcard-settings';
import { WordCard } from './word-card';
import { WordFormAction } from './word-form-dialog';

type Props = {
  book: BookWithWords;
  createWordAction: WordFormAction;
  updateBookAction: BookFormAction;
  updateWordAction: (
    id: string,
    prevState: WordFormState,
    formData: FormData,
  ) => Promise<WordFormState>;
  deleteBookAction: DeleteAction;
  deleteWordAction: (id: string) => ReturnType<DeleteAction>;
};

export function BookDetail({
  book,
  createWordAction,
  updateBookAction,
  updateWordAction,
  deleteBookAction,
  deleteWordAction,
}: Props) {
  const wordCount = book.words.length;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <AppLink
        href="/books"
        className="mb-4 inline-flex items-center gap-1 text-sm text-foreground"
      >
        <ArrowLeft className="size-4" />
        Your Books
      </AppLink>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="grid min-w-0 gap-1">
          <h1 className="text-2xl font-bold wrap-anywhere">{book.title}</h1>
          {book.description && (
            <p className="wrap-anywhere whitespace-pre-line">{book.description}</p>
          )}
          <p className="text-sm">
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <EditBook book={book} action={updateBookAction} />
          <DeleteBook book={book} wordCount={wordCount} action={deleteBookAction} />
          {wordCount > 0 && (
            <div className="flex gap-2">
              <Button asChild variant="outline">
                <Link href={`/books/${book.id}/flashcards`}>
                  <GalleryVertical />
                  Flashcards
                </Link>
              </Button>
              <FlashcardSettings />
            </div>
          )}
          <CreateWord action={createWordAction} />
        </div>
      </div>
      {wordCount === 0 ? (
        <Card>
          <CardHeader className="text-center">
            <CardTitle>No words yet</CardTitle>
            <CardDescription>Add your first word to get started.</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <ul className="grid gap-2">
          {book.words.map((word) => (
            <li key={word.id}>
              <WordCard
                word={word}
                updateAction={updateWordAction.bind(null, word.id)}
                deleteAction={deleteWordAction.bind(null, word.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
