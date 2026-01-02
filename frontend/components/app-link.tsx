import Link from 'next/link';

import { cn } from '@/lib/utils';

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function AppLink({ href, children, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        'text-blue-500 cursor-pointer hover:opacity-80 transition-opacity underline-offset-4 hover:underline',
        className,
      )}
    >
      {children}
    </Link>
  );
}
