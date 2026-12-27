'use client';

import { useState } from 'react';

import { DeleteAction } from '@/components/delete-dialog-content';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Word } from '@/types/supabase/words';

import { WordFormState } from '../type';
import { WordCard } from './word-card';

type Props = {
  words: Word[];
  updateAction: (
    id: string,
    prevState: WordFormState,
    formData: FormData,
  ) => Promise<WordFormState>;
  archiveAction: (id: string, isArchived: boolean) => Promise<{ errorMessage?: string }>;
  deleteAction: (id: string) => ReturnType<DeleteAction>;
};

export function WordList({ words, updateAction, archiveAction, deleteAction }: Props) {
  const [isArchivedShown, setIsArchivedShown] = useState(false);

  const activeWords = words.filter(({ isArchived }) => !isArchived);
  const archivedWords = words.filter(({ isArchived }) => isArchived);
  const visibleWords = isArchivedShown ? [...activeWords, ...archivedWords] : activeWords;

  return (
    <div className="grid gap-4">
      {archivedWords.length > 0 && (
        <label className="flex cursor-pointer items-center gap-2 justify-self-end text-sm font-medium">
          Show archived ({archivedWords.length})
          <input
            type="checkbox"
            role="switch"
            checked={isArchivedShown}
            onChange={(event) => setIsArchivedShown(event.target.checked)}
            className="size-5 shrink-0 cursor-pointer accent-primary"
          />
        </label>
      )}
      {visibleWords.length === 0 ? (
        <Card>
          <CardHeader className="text-center">
            <CardTitle>{words.length === 0 ? 'No words yet' : 'All words are archived'}</CardTitle>
            <CardDescription>
              {words.length === 0
                ? 'Add your first word to get started.'
                : 'Turn on "Show archived" to see them.'}
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <ul className="grid gap-2">
          {visibleWords.map((word) => (
            <li key={word.id}>
              <WordCard
                word={word}
                updateAction={updateAction.bind(null, word.id)}
                archiveAction={archiveAction.bind(null, word.id)}
                deleteAction={deleteAction.bind(null, word.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
