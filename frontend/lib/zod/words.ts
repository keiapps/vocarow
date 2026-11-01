import z from 'zod';

export const wordSchema = z.object({
  word: z
    .string()
    .trim()
    .min(1, 'Word is required')
    .max(100, 'Word must be 100 characters or less'),
  meaning: z
    .string()
    .trim()
    .min(1, 'Meaning is required')
    .max(500, 'Meaning must be 500 characters or less'),
  memo: z.string().trim().max(1000, 'Memo must be 1000 characters or less').nullable().optional(),
});

export const WORD_FIELD = wordSchema.keyof().enum;

export type WordSchemaField = z.infer<typeof wordSchema>;

export type WordSchemaFieldErrors = z.ZodFlattenedError<WordSchemaField>['fieldErrors'];
