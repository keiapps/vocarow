import { Card, CardContent } from '@/components/ui/card';
import { Word } from '@/types/supabase/words';

import { EditWord } from './edit-word';
import { MemorizedBadge } from './memorized-badge';
import { WordFormAction } from './word-form-dialog';

type Props = {
  word: Word;
  updateAction: WordFormAction;
};

export function WordCard({ word, updateAction }: Props) {
  return (
    <Card className="py-4">
      <CardContent className="flex items-start gap-2">
        <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[1fr_2fr] sm:gap-6">
          <div className="grid justify-items-start gap-1">
            <p className="font-semibold wrap-anywhere">{word.word}</p>
            {word.isMemorized && <MemorizedBadge />}
          </div>
          <div className="grid gap-2">
            <p className="wrap-anywhere whitespace-pre-line">{word.meaning}</p>
            {word.memo && (
              <p className="text-sm text-muted-foreground wrap-anywhere whitespace-pre-line">
                {word.memo}
              </p>
            )}
          </div>
        </div>
        <EditWord word={word} action={updateAction} />
      </CardContent>
    </Card>
  );
}
