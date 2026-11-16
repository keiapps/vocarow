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

export type DeleteAction = () => Promise<{ errorMessage?: string }>;

type Props = {
  heading: string;
  description: string;
  action: DeleteAction;
  onClose: () => void;
};

export function DeleteDialogContent({ heading, description, action, onClose }: Props) {
  const [errorMessage, formAction, isPending] = useActionState(async () => {
    const result = await action();
    if (!result.errorMessage) onClose();
    return result.errorMessage ?? '';
  }, '');

  // Keep the dialog open while deleting, so that an error is not lost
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
        <DialogDescription className="wrap-anywhere">{description}</DialogDescription>
      </DialogHeader>
      <Form action={formAction} className="flex flex-col gap-6">
        <ErrorMessage message={errorMessage} />
        <DialogFooter>
          <Button type="button" variant="outline" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="destructive" disabled={isPending}>
            {isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogFooter>
      </Form>
    </DialogContent>
  );
}
