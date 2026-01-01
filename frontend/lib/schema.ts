import z from 'zod';

export const authSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const vocabularyBookSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(500).nullable().optional(),
});

export const vocabularyWordSchema = z.object({
  vocabularyBookId: z.string(),
  word: z.string().min(1).max(100),
  meaning: z.string().max(500),
  memo: z.string().max(1000).nullable().optional(),
  isMemorized: z.boolean().optional(),
  memorizedAt: z.string().nullable().optional(),
});
