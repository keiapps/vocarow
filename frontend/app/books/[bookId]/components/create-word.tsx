'use client';

import { Plus } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';

import { WordFormAction, WordFormDialogContent } from './word-form-dialog';

type Props = {
  action: WordFormAction;
};

export function CreateWord({ action }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button">
          <Plus />
          Add Word
        </Button>
      </DialogTrigger>
      {/* Unmounted on close, so the form state is reset the next time it opens */}
      {isOpen && (
        <WordFormDialogContent
          heading="Add Word"
          description="Add a word to this book with its front, back, and an optional memo."
          submitLabel="Add"
          pendingLabel="Adding..."
          action={action}
          onClose={() => setIsOpen(false)}
        />
      )}
    </Dialog>
  );
}
