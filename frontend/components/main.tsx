type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Main({ children, className }: Props) {
  return (
    <main className={`min-h-screen w-full px-4 py-6 sm:px-6 ${className ?? ''}`}>{children}</main>
  );
}
