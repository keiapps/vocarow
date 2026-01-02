import { cn } from '@/lib/utils';

type Props = {
  message?: string | string[] | null;
  className?: string;
  hideWhenEmpty?: boolean;
  alert?: boolean;
};

export function ErrorMessage({ message, className, hideWhenEmpty = true, alert = true }: Props) {
  const text = Array.isArray(message) ? message.filter(Boolean).join('\n') : (message ?? '');

  if (hideWhenEmpty && !text) return null;

  return (
    <p
      className={cn('text-sm text-destructive whitespace-pre-line', className)}
      role={alert ? 'alert' : undefined}
      aria-live={alert ? 'polite' : undefined}
    >
      {text}
    </p>
  );
}
