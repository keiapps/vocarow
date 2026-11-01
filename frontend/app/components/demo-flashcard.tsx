'use client';

import { Check, RotateCcw } from 'lucide-react';
import { useState } from 'react';

import { CardFace } from '@/app/books/[bookId]/flashcards/components/flashcards';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const DEMO_WORDS = [
  {
    word: 'serendipity',
    meaning: 'Finding something good without looking for it',
    memo: 'Meeting an old friend abroad was pure serendipity.',
  },
  {
    word: 'resilient',
    meaning: 'Able to recover quickly from difficulty',
    memo: 'Children are often surprisingly resilient.',
  },
  {
    word: 'meticulous',
    meaning: 'Showing great attention to detail',
    memo: 'She keeps meticulous notes.',
  },
];

export function DemoFlashcard() {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [memorizedCount, setMemorizedCount] = useState(0);

  const word = DEMO_WORDS.at(index);

  const mark = (isMemorized: boolean) => {
    if (isMemorized) setMemorizedCount((current) => current + 1);
    setIndex((current) => current + 1);
    setIsFlipped(false);
  };

  const restart = () => {
    setIndex(0);
    setIsFlipped(false);
    setMemorizedCount(0);
  };

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>Try it: click the card to flip it</p>
        <p className="font-medium text-foreground">
          {Math.min(index + 1, DEMO_WORDS.length)} / {DEMO_WORDS.length}
        </p>
      </div>

      {word ? (
        <>
          {/* Remounted per word, so that the next meaning is not revealed while flipping back */}
          <button
            key={word.word}
            type="button"
            aria-live="polite"
            onClick={() => setIsFlipped((current) => !current)}
            className="block h-72 w-full cursor-pointer rounded-xl text-left outline-none perspective-distant focus-visible:ring-[3px] focus-visible:ring-ring"
          >
            <span
              className={cn(
                'relative block size-full transition-transform duration-500 transform-3d motion-reduce:transition-none',
                isFlipped && 'rotate-y-180',
              )}
            >
              <CardFace label="Word" isHidden={isFlipped} isMemorized={false}>
                <span className="m-auto text-center text-3xl font-semibold wrap-anywhere">
                  {word.word}
                </span>
              </CardFace>
              <CardFace
                label="Meaning"
                isHidden={!isFlipped}
                isMemorized={false}
                className="rotate-y-180"
              >
                <span className="m-auto grid gap-4 text-center">
                  <span className="text-xl wrap-anywhere">{word.meaning}</span>
                  <span className="text-sm text-muted-foreground wrap-anywhere">{word.memo}</span>
                </span>
              </CardFace>
            </span>
          </button>

          <div className="flex justify-center gap-2">
            <Button type="button" variant="outline" onClick={() => mark(false)}>
              Still learning
            </Button>
            <Button type="button" onClick={() => mark(true)}>
              <Check />
              Got it
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="flex h-72 flex-col items-center justify-center gap-2 rounded-xl border bg-card p-6 text-center text-card-foreground shadow-sm">
            <p className="text-xl font-semibold">Round complete</p>
            <p className="text-sm text-muted-foreground">
              {memorizedCount} of {DEMO_WORDS.length} cards memorized
            </p>
          </div>

          <div className="flex justify-center">
            <Button type="button" variant="outline" onClick={restart}>
              <RotateCcw />
              Try again
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
