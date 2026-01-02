'use server';

import { toCamel, toSnake } from '@/lib/case';
import { pickFromFormData } from '@/lib/form';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { vocabularyBookSchema } from '@/lib/zod/vocabulary-books';
import { VocabularyBook } from '@/types/supabase/vocabulary-books';

const TABLE_NAME = 'vocabulary_books';
const schema = vocabularyBookSchema;

export const getVocabularyBooks = async (): Promise<VocabularyBook[]> => {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);

  return toCamel<VocabularyBook[]>(data ?? []);
};

// TODO: fix for form state
export const createVocabularyBook = async (formData: FormData): Promise<void> => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error('Parsed Error!');
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from(TABLE_NAME).insert(toSnake(parsed.data));

  if (error) throw new Error(error.message);
};

// TODO: fix for form state
export const updateVocabularyBook = async (id: number, formData: FormData): Promise<void> => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error('Parsed Error!');
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from(TABLE_NAME).update(toSnake(parsed.data)).eq('id', id);

  if (error) throw new Error(error.message);
};
