'use client';

import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { MemorizedBadge } from '@/app/books/[bookId]/components/memorized-badge';
import { ErrorMessage } from '@/components/error-message';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useFlashcardSettings } from '@/lib/flashcard-settings';
import { speak, stopSpeaking } from '@/lib/speech';
import { cn } from '@/lib/utils';
import { Word } from '@/types/supabase/words';

type Props = {
  words: Word[];
  action: (id: string, isMemorized: boolean) => Promise<{ errorMessage?: string }>;
};

const toShuffled = (words: Word[]): Word[] => {
  const result = [...words];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

export function Flashcards({ words, action }: Props) {
  const [deck, setDeck] = useState(words);
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [memorized, setMemorized] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(words.map((word) => [word.id, word.isMemorized])),
  );
  const [errorMessage, setErrorMessage] = useState('');
  const cardRef = useRef<HTMLButtonElement>(null);
  const { isFrontSoundEnabled, isBackSoundEnabled, firstSide } = useFlashcardSettings();

  const word = deck.at(index);
  // isFlipped means the card has been turned over from the side shown first
  const isBackShown = isFlipped !== (firstSide === 'back');

  // The index equal to the deck length is the summary shown after the last card
  const move = useCallback(
    (delta: number) => {
      setIndex((current) => Math.min(Math.max(current + delta, 0), deck.length));
      setIsFlipped(false);
    },
    [deck.length],
  );

  const startDeck = (nextDeck: Word[]) => {
    setDeck(nextDeck);
    setIndex(0);
    setIsFlipped(false);
  };

  const mark = async (id: string, isMemorized: boolean) => {
    const previous = memorized[id];

    setMemorized((current) => ({ ...current, [id]: isMemorized }));
    setErrorMessage('');
    move(1);

    const result = await action(id, isMemorized);

    if (result.errorMessage) {
      setMemorized((current) => ({ ...current, [id]: previous }));
      setErrorMessage(result.errorMessage);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);

      // A focused button handles the space key by itself
      if (event.key === ' ' && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        setIsFlipped((current) => !current);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [move]);

  // Keep the focus on the card, so that the space key flips it instead of pressing the last button again
  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
  }, [deck, index]);

  // Read the visible side aloud whenever the card or its side changes, if sound is on for that side
  const isSoundEnabled = isBackShown ? isBackSoundEnabled : isFrontSoundEnabled;

  useEffect(() => {
    if (!isSoundEnabled || !word) return;

    speak(isBackShown ? word.back : word.front);

    return stopSpeaking;
  }, [isSoundEnabled, word, isBackShown, deck]);

  const stillLearningWords = words.filter(({ id }) => !memorized[id]);
  const memorizedCount = deck.filter(({ id }) => memorized[id]).length;

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium">
          {Math.min(index + 1, deck.length)} / {deck.length}
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => startDeck(toShuffled(deck))}
        >
          <Shuffle />
          Shuffle
        </Button>
      </div>

      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={deck.length}
        aria-valuenow={index}
        className="h-1.5 overflow-hidden rounded-full bg-white/50 dark:bg-white/15"
      >
        <div
          className="h-full bg-primary transition-[width]"
          style={{ width: `${(index / deck.length) * 100}%` }}
        />
      </div>

      {errorMessage && (
        <div className="rounded-md bg-card px-3 py-2">
          <ErrorMessage message={errorMessage} />
        </div>
      )}

      {word ? (
        <>
          {/* Remounted per word, so that the next back side is not revealed while flipping back */}
          <button
            key={word.id}
            ref={cardRef}
            type="button"
            aria-live="polite"
            onClick={() => setIsFlipped((current) => !current)}
            className="block h-80 w-full cursor-pointer rounded-xl text-left outline-none perspective-distant focus-visible:ring-[3px] focus-visible:ring-ring sm:h-96"
          >
            <span
              className={cn(
                'relative block size-full transition-transform duration-500 transform-3d motion-reduce:transition-none',
                isBackShown && 'rotate-y-180',
              )}
            >
              <CardFace label="Front" isHidden={isBackShown} isMemorized={memorized[word.id]}>
                <span className="m-auto text-center text-3xl font-semibold wrap-anywhere">
                  {word.front}
                </span>
              </CardFace>
              <CardFace
                label="Back"
                isHidden={!isBackShown}
                isMemorized={memorized[word.id]}
                className="rotate-y-180"
              >
                <span className="m-auto grid gap-4 text-center">
                  <span className="text-xl wrap-anywhere whitespace-pre-line">{word.back}</span>
                  {word.memo && (
                    <span className="text-sm text-muted-foreground wrap-anywhere whitespace-pre-line">
                      {word.memo}
                    </span>
                  )}
                </span>
              </CardFace>
            </span>
          </button>

          <p className="hidden text-center text-sm sm:block">
            Space to flip, ← → to move between cards
          </p>

          <div className="flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous card"
              disabled={index === 0}
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </Button>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => mark(word.id, false)}>
                Still learning
              </Button>
              <Button type="button" onClick={() => mark(word.id, true)}>
                <Check />
                Got it
              </Button>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next card"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </>
      ) : (
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Round complete</CardTitle>
            <CardDescription>
              {memorizedCount} of {deck.length} {deck.length === 1 ? 'card' : 'cards'} memorized
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-2">
            <Button type="button" variant="outline" onClick={() => startDeck(words)}>
              <RotateCcw />
              Study all
            </Button>
            {stillLearningWords.length > 0 && (
              <Button type="button" onClick={() => startDeck(stillLearningWords)}>
                Review still learning ({stillLearningWords.length})
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

type CardFaceProps = {
  label: string;
  isHidden: boolean;
  isMemorized: boolean;
  className?: string;
  children: React.ReactNode;
};

export function CardFace({ label, isHidden, isMemorized, className, children }: CardFaceProps) {
  return (
    <span
      aria-hidden={isHidden}
      className={cn(
        'absolute inset-0 flex flex-col gap-2 overflow-y-auto rounded-xl border bg-card p-6 text-card-foreground shadow-sm backface-hidden',
        className,
      )}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        {isMemorized && <MemorizedBadge />}
      </span>
      <span className="flex flex-1 flex-col">{children}</span>
    </span>
  );
}
