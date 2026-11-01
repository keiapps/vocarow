import { BookSchemaField, BookSchemaFieldErrors } from '@/lib/zod/books';
import { FormState } from '@/types/form-state';

export type BookFormState = FormState<BookSchemaField, BookSchemaFieldErrors> & {
  isSuccess?: boolean;
};
