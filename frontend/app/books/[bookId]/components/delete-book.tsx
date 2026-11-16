'use client';

import { Trash2 } from 'lucide-react';
import { useState } from 'react';

import { DeleteAction, DeleteDialogContent } from '@/components/delete-dialog-content';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Book } from '@/types/supabase/books';

type Props = {
  book: Book;
  wordCount: number;
  action: DeleteAction;
};

export function DeleteBook({ book, wordCount, action }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" className="text-destructive">
          <Trash2 />
          Delete
        </Button>
      </DialogTrigger>
      {/* Unmounted on close, so the error is reset the next time it opens */}
      {isOpen && (
        <DeleteDialogContent
          heading="Delete Book"
          description={`"${book.title}" and its ${wordCount} ${wordCount === 1 ? 'word' : 'words'} will be permanently deleted.`}
          action={action}
          onClose={() => setIsOpen(false)}
        />
      )}
    </Dialog>
  );
}
