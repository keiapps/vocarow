'use client';

import { Trash2 } from 'lucide-react';
import { useState } from 'react';

import { DeleteAction, DeleteDialogContent } from '@/components/delete-dialog-content';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Word } from '@/types/supabase/words';

type Props = {
  word: Word;
  action: DeleteAction;
};

export function DeleteWord({ word, action }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${word.front}`}>
          <Trash2 />
        </Button>
      </DialogTrigger>
      {/* Unmounted on close, so the error is reset the next time it opens */}
      {isOpen && (
        <DeleteDialogContent
          heading="Delete Word"
          description={`"${word.front}" will be permanently deleted.`}
          action={action}
          onClose={() => setIsOpen(false)}
        />
      )}
    </Dialog>
  );
}
