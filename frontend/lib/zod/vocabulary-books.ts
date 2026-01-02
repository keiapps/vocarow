import z from 'zod';

export const vocabularyBookSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(500).nullable().optional(),
});

export const VOCABULARY_BOOK_FIELD = vocabularyBookSchema.keyof().enum;

export type VocabularyBookSchemaField = z.infer<typeof vocabularyBookSchema>;

export type VocabularyBookSchemaFieldErrors =
  z.ZodFlattenedError<VocabularyBookSchemaField>['fieldErrors'];
