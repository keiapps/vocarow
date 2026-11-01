'use client';

import { Plus } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';

import { BookFormAction, BookFormDialogContent } from './book-form-dialog';

type Props = {
  action: BookFormAction;
};

export function CreateBook({ action }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button">
          <Plus />
          New Book
        </Button>
      </DialogTrigger>
      {/* Unmounted on close, so the form state is reset the next time it opens */}
      {isOpen && (
        <BookFormDialogContent
          heading="New Book"
          description="Add a title and an optional description."
          submitLabel="Create"
          pendingLabel="Creating..."
          action={action}
          onClose={() => setIsOpen(false)}
        />
      )}
    </Dialog>
  );
}
