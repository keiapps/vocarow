import z from 'zod';

export const bookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(100, 'Title must be 100 characters or less'),
  description: z
    .string()
    .trim()
    .max(500, 'Description must be 500 characters or less')
    .nullable()
    .optional(),
});

export const BOOK_FIELD = bookSchema.keyof().enum;

export type BookSchemaField = z.infer<typeof bookSchema>;

export type BookSchemaFieldErrors = z.ZodFlattenedError<BookSchemaField>['fieldErrors'];
