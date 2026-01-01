import type { z } from 'zod';

// Convert FormData to plain object based on Zod schema keys
export const pickFromFormData = <T extends z.ZodRawShape>(
  formData: FormData,
  schema: z.ZodObject<T>,
): Record<keyof T, unknown> => {
  const result = {} as Record<keyof T, unknown>;

  for (const key of Object.keys(schema.shape) as (keyof T)[]) {
    result[key] = formData.get(key as string);
  }

  return result;
};
