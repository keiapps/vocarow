'use client';

import { Archive, ArchiveRestore } from 'lucide-react';
import { useState, useTransition } from 'react';

import { DeleteAction } from '@/components/delete-dialog-content';
import { ErrorMessage } from '@/components/error-message';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Word } from '@/types/supabase/words';

import { ArchivedBadge } from './archived-badge';
import { DeleteWord } from './delete-word';
import { EditWord } from './edit-word';
import { MemorizedBadge } from './memorized-badge';
import { WordFormAction } from './word-form-dialog';

type Props = {
  word: Word;
  updateAction: WordFormAction;
  archiveAction: (isArchived: boolean) => Promise<{ errorMessage?: string }>;
  deleteAction: DeleteAction;
};

export function WordCard({ word, updateAction, archiveAction, deleteAction }: Props) {
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const archiveLabel = `${word.isArchived ? 'Unarchive' : 'Archive'} ${word.front}`;

  const toggleArchived = () => {
    setErrorMessage('');
    startTransition(async () => {
      const result = await archiveAction(!word.isArchived);
      setErrorMessage(result.errorMessage ?? '');
    });
  };

  return (
    <Card className="py-4">
      <CardContent className="grid gap-2">
        <div className="flex items-start gap-2">
          <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[1fr_2fr] sm:gap-6">
            <div className="grid justify-items-start gap-1">
              <p className="font-semibold wrap-anywhere">{word.front}</p>
              {word.isMemorized && <MemorizedBadge />}
              {word.isArchived && <ArchivedBadge />}
            </div>
            <div className="grid gap-2">
              <p className="wrap-anywhere whitespace-pre-line">{word.back}</p>
              {word.memo && (
                <p className="text-sm text-muted-foreground wrap-anywhere whitespace-pre-line">
                  {word.memo}
                </p>
              )}
            </div>
          </div>
          <div className="flex shrink-0 gap-1">
            <EditWord word={word} action={updateAction} />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={archiveLabel}
              title={word.isArchived ? 'Unarchive' : 'Archive'}
              disabled={isPending}
              onClick={toggleArchived}
            >
              {word.isArchived ? <ArchiveRestore /> : <Archive />}
            </Button>
            <DeleteWord word={word} action={deleteAction} />
          </div>
        </div>
        {errorMessage && <ErrorMessage message={errorMessage} />}
      </CardContent>
    </Card>
  );
}
