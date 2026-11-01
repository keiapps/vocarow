import { WordSchemaField, WordSchemaFieldErrors } from '@/lib/zod/words';
import { FormState } from '@/types/form-state';

export type WordFormState = FormState<WordSchemaField, WordSchemaFieldErrors> & {
  isSuccess?: boolean;
};
