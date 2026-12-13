'use client';

import { Settings2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CardSide, useFlashcardSettings } from '@/lib/flashcard-settings';
import { cn } from '@/lib/utils';

const SIDE_OPTIONS: { value: CardSide; label: string; description: string }[] = [
  { value: 'front', label: 'Front', description: 'Show the front, then flip to the back' },
  { value: 'back', label: 'Back', description: 'Show the back, then flip to the front' },
];

type SoundKey = 'isFrontSoundEnabled' | 'isBackSoundEnabled';

const SOUND_OPTIONS: { key: SoundKey; label: string }[] = [
  { key: 'isFrontSoundEnabled', label: 'Front' },
  { key: 'isBackSoundEnabled', label: 'Back' },
];

export function FlashcardSettings() {
  const { isFrontSoundEnabled, isBackSoundEnabled, isSpeechSupported, firstSide, updateSettings } =
    useFlashcardSettings();
  const soundSettings: Record<SoundKey, boolean> = { isFrontSoundEnabled, isBackSoundEnabled };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="icon" aria-label="Flashcard settings">
          <Settings2 />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Flashcard Settings</DialogTitle>
          <DialogDescription>Changes are saved on this device right away.</DialogDescription>
        </DialogHeader>

        <fieldset className="grid gap-2" disabled={!isSpeechSupported}>
          <legend className="mb-2 grid gap-1">
            <span className="text-sm font-medium">Sound</span>
            <span className="text-sm text-muted-foreground">
              {isSpeechSupported
                ? 'Choose which sides are read aloud when shown'
                : 'This browser cannot read text aloud'}
            </span>
          </legend>
          {SOUND_OPTIONS.map((option) => (
            <label
              key={option.key}
              className={cn(
                'flex cursor-pointer items-center justify-between gap-4 rounded-md border p-3',
                !isSpeechSupported && 'cursor-not-allowed opacity-50',
              )}
            >
              <span className="text-sm font-medium">{option.label}</span>
              <input
                type="checkbox"
                role="switch"
                checked={soundSettings[option.key]}
                onChange={(event) => updateSettings({ [option.key]: event.target.checked })}
                className="size-5 shrink-0 cursor-pointer accent-primary disabled:cursor-not-allowed"
              />
            </label>
          ))}
        </fieldset>

        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm font-medium">Show first</legend>
          {SIDE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-md border p-3 has-checked:border-primary"
            >
              <input
                type="radio"
                name="first-side"
                value={option.value}
                checked={firstSide === option.value}
                onChange={() => updateSettings({ firstSide: option.value })}
                className="size-4 shrink-0 cursor-pointer accent-primary"
              />
              <span className="grid gap-1">
                <span className="text-sm font-medium">{option.label}</span>
                <span className="text-sm text-muted-foreground">{option.description}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button">Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
