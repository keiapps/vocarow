'use server';

import { toCamel, toSnake } from '@/lib/case';
import { vocabularyWordSchema } from '@/lib/schema';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { pickFromFormData } from '@/lib/zod';

import type { VocabularyWord } from '@/types/api/vocabulary-words';

const TABLE_NAME = 'vocabulary_words';
const schema = vocabularyWordSchema;

export const getVocabularyWords = async (vocabularyBookId: number): Promise<VocabularyWord[]> => {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('vocabulary_book_id', vocabularyBookId)
    .order('created_at', { ascending: true });

  if (error) throw new Error(error.message);

  return toCamel<VocabularyWord[]>(data ?? []);
};

export const createVocabularyWord = async (formData: FormData): Promise<void> => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error('Invalid input');
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from(TABLE_NAME).insert(toSnake(parsed.data));

  if (error) throw new Error(error.message);
};

export const updateVocabularyWord = async (id: number, formData: FormData): Promise<void> => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error('Invalid input');
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from(TABLE_NAME).update(toSnake(parsed.data)).eq('id', id);

  if (error) throw new Error(error.message);
};
