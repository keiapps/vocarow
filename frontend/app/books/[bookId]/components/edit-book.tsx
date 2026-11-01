'use client';

import { Pencil } from 'lucide-react';
import { useState } from 'react';

import { BookFormAction, BookFormDialogContent } from '@/app/books/components/book-form-dialog';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Book } from '@/types/supabase/books';

type Props = {
  book: Book;
  action: BookFormAction;
};

export function EditBook({ book, action }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <Pencil />
          Edit
        </Button>
      </DialogTrigger>
      {/* Unmounted on close, so the form state is reset the next time it opens */}
      {isOpen && (
        <BookFormDialogContent
          heading="Edit Book"
          description="Change the title and description of this book."
          submitLabel="Save"
          pendingLabel="Saving..."
          defaultValues={{ title: book.title, description: book.description }}
          action={action}
          onClose={() => setIsOpen(false)}
        />
      )}
    </Dialog>
  );
}
