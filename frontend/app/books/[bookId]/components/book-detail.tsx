import { ArrowLeft, GalleryVertical } from 'lucide-react';
import Link from 'next/link';

import { BookFormAction } from '@/app/books/components/book-form-dialog';
import { AppLink } from '@/components/app-link';
import { DeleteAction } from '@/components/delete-dialog-content';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { BookWithWords } from '@/types/supabase/books';

import { WordFormState } from '../type';
import { CreateWord } from './create-word';
import { DeleteBook } from './delete-book';
import { EditBook } from './edit-book';
import { FlashcardSettings } from './flashcard-settings';
import { WordFormAction } from './word-form-dialog';
import { WordList } from './word-list';

type Props = {
  book: BookWithWords;
  createWordAction: WordFormAction;
  updateBookAction: BookFormAction;
  updateWordAction: (
    id: string,
    prevState: WordFormState,
    formData: FormData,
  ) => Promise<WordFormState>;
  archiveWordAction: (id: string, isArchived: boolean) => Promise<{ errorMessage?: string }>;
  deleteBookAction: DeleteAction;
  deleteWordAction: (id: string) => ReturnType<DeleteAction>;
};

export function BookDetail({
  book,
  createWordAction,
  updateBookAction,
  updateWordAction,
  archiveWordAction,
  deleteBookAction,
  deleteWordAction,
}: Props) {
  const wordCount = book.words.filter(({ isArchived }) => !isArchived).length;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-4 flex items-center justify-between gap-4">
        <AppLink href="/books" className="inline-flex items-center gap-1 text-sm text-foreground">
          <ArrowLeft className="size-4" />
          Your Books
        </AppLink>
        <ThemeToggle />
      </div>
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
          {/* Archived words are deleted with the book too */}
          <DeleteBook book={book} wordCount={book.words.length} action={deleteBookAction} />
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
      <WordList
        words={book.words}
        updateAction={updateWordAction}
        archiveAction={archiveWordAction}
        deleteAction={deleteWordAction}
      />
    </div>
  );
}
