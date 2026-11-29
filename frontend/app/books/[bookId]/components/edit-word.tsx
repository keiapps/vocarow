'use client';

import { Pencil } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Word } from '@/types/supabase/words';

import { WordFormAction, WordFormDialogContent } from './word-form-dialog';

type Props = {
  word: Word;
  action: WordFormAction;
};

export function EditWord({ word, action }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${word.front}`}>
          <Pencil />
        </Button>
      </DialogTrigger>
      {/* Unmounted on close, so the form state is reset the next time it opens */}
      {isOpen && (
        <WordFormDialogContent
          heading="Edit Word"
          description="Change the front, back, and memo of this word."
          submitLabel="Save"
          pendingLabel="Saving..."
          defaultValues={{ front: word.front, back: word.back, memo: word.memo }}
          action={action}
          onClose={() => setIsOpen(false)}
        />
      )}
    </Dialog>
  );
}
