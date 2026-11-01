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
import { BOOK_FIELD, BookSchemaField } from '@/lib/zod/books';

import { INITIAL_BOOK_FORM_STATE } from '../const';
import { BookFormState } from '../type';

export type BookFormAction = (
  prevState: BookFormState,
  formData: FormData,
) => Promise<BookFormState>;

type Props = {
  heading: string;
  description: string;
  submitLabel: string;
  pendingLabel: string;
  defaultValues?: BookSchemaField;
  action: BookFormAction;
  onClose: () => void;
};

export function BookFormDialogContent({
  heading,
  description,
  submitLabel,
  pendingLabel,
  defaultValues = INITIAL_BOOK_FORM_STATE.field,
  action,
  onClose,
}: Props) {
  const [formState, formAction, isPending] = useActionState(
    async (prevState: BookFormState, formData: FormData) => {
      const nextState = await action(prevState, formData);
      if (nextState.isSuccess) onClose();
      return nextState;
    },
    { ...INITIAL_BOOK_FORM_STATE, field: defaultValues },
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
          <Label htmlFor={BOOK_FIELD.title}>Title</Label>
          <Input
            id={BOOK_FIELD.title}
            name={BOOK_FIELD.title}
            placeholder="TOEFL Essentials"
            defaultValue={formState.field.title}
            aria-invalid={Boolean(formState.fieldErrors?.title?.length)}
          />
          <ErrorMessage message={formState.fieldErrors?.title} />
        </div>
        <div className="grid gap-1">
          <Label htmlFor={BOOK_FIELD.description}>Description (optional)</Label>
          <Textarea
            id={BOOK_FIELD.description}
            name={BOOK_FIELD.description}
            defaultValue={formState.field.description ?? ''}
            aria-invalid={Boolean(formState.fieldErrors?.description?.length)}
          />
          <ErrorMessage message={formState.fieldErrors?.description} />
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
