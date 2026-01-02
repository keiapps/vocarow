import z from 'zod';

/** Auth schema */
export const authSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

/** Auth schema fields enum */
export const AUTH_FIELD = authSchema.keyof().enum;

/** Auth schema field types */
export type AuthSchemaField = z.infer<typeof authSchema>;

/** Auth schema field errors */
export type AuthSchemaFieldErrors = z.ZodFlattenedError<AuthSchemaField>['fieldErrors'];
