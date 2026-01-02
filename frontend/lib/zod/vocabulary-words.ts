import z from 'zod';

export const vocabularyWordSchema = z.object({
  vocabularyBookId: z.string(),
  word: z.string().min(1).max(100),
  meaning: z.string().max(500),
  memo: z.string().max(1000).nullable().optional(),
  isMemorized: z.boolean().optional(),
  memorizedAt: z.string().nullable().optional(),
});

export const VOCABULARY_WORD_FIELD = vocabularyWordSchema.keyof().enum;

export type VocabularyWordSchemaField = z.infer<typeof vocabularyWordSchema>;

export type VocabularyWordSchemaFieldErrors =
  z.ZodFlattenedError<VocabularyWordSchemaField>['fieldErrors'];
