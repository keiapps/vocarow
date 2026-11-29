import z from 'zod';

export const wordSchema = z.object({
  front: z
    .string()
    .trim()
    .min(1, 'Front is required')
    .max(100, 'Front must be 100 characters or less'),
  back: z.string().trim().min(1, 'Back is required'),
  memo: z.string().trim().max(1000, 'Memo must be 1000 characters or less').nullable().optional(),
});

export const WORD_FIELD = wordSchema.keyof().enum;

export type WordSchemaField = z.infer<typeof wordSchema>;

export type WordSchemaFieldErrors = z.ZodFlattenedError<WordSchemaField>['fieldErrors'];
