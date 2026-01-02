type Props = {
  action?: (formData: FormData) => void | Promise<void>;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  children: React.ReactNode;
  className?: string;
};

export function Form({ action, onSubmit, children, className }: Props) {
  return (
    <form action={action} onSubmit={onSubmit} noValidate className={className}>
      {children}
    </form>
  );
}
