'use client';

import { useActionState } from 'react';

import { ErrorMessage } from '@/components/error-message';
import { Form } from '@/components/form';
import { Button } from '@/components/ui/button';
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { WORD_FIELD, WordSchemaField } from '@/lib/zod/words';

import { INITIAL_WORD_FORM_STATE } from '../const';
import { WordFormState } from '../type';

export type WordFormAction = (
  prevState: WordFormState,
  formData: FormData,
) => Promise<WordFormState>;

type Props = {
  heading: string;
  description: string;
  submitLabel: string;
  pendingLabel: string;
  defaultValues?: WordSchemaField;
  action: WordFormAction;
  onClose: () => void;
};

export function WordFormDialogContent({
  heading,
  description,
  submitLabel,
  pendingLabel,
  defaultValues = INITIAL_WORD_FORM_STATE.field,
  action,
  onClose,
}: Props) {
  const [formState, formAction, isPending] = useActionState(
    async (prevState: WordFormState, formData: FormData) => {
      const nextState = await action(prevState, formData);
      if (nextState.isSuccess) onClose();
      return nextState;
    },
    { ...INITIAL_WORD_FORM_STATE, field: defaultValues },
  );

  // Keep the dialog open while submitting, so that an error is not lost
  const preventCloseWhilePending = (event: Event) => {
    if (isPending) event.preventDefault();
  };

  return (
    <DialogContent
      onEscapeKeyDown={preventCloseWhilePending}
      onInteractOutside={preventCloseWhilePending}
    >
      <DialogHeader>
        <DialogTitle>{heading}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <Form action={formAction} className="flex flex-col gap-6">
        <div className="grid gap-1">
          <Label htmlFor={WORD_FIELD.word}>Word</Label>
          <Input
            id={WORD_FIELD.word}
            name={WORD_FIELD.word}
            defaultValue={formState.field.word}
            aria-invalid={Boolean(formState.fieldErrors?.word?.length)}
          />
          <ErrorMessage message={formState.fieldErrors?.word} />
        </div>
        <div className="grid gap-1">
          <Label htmlFor={WORD_FIELD.meaning}>Meaning</Label>
          <Textarea
            id={WORD_FIELD.meaning}
            name={WORD_FIELD.meaning}
            defaultValue={formState.field.meaning}
            aria-invalid={Boolean(formState.fieldErrors?.meaning?.length)}
          />
          <ErrorMessage message={formState.fieldErrors?.meaning} />
        </div>
        <div className="grid gap-1">
          <Label htmlFor={WORD_FIELD.memo}>Memo (optional)</Label>
          <Textarea
            id={WORD_FIELD.memo}
            name={WORD_FIELD.memo}
            defaultValue={formState.field.memo ?? ''}
            aria-invalid={Boolean(formState.fieldErrors?.memo?.length)}
          />
          <ErrorMessage message={formState.fieldErrors?.memo} />
        </div>
        <ErrorMessage message={formState.commonErrorMessage} />
        <DialogFooter>
          <Button type="button" variant="outline" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? pendingLabel : submitLabel}
          </Button>
        </DialogFooter>
      </Form>
    </DialogContent>
  );
}
