'use server';

import { toCamel, toSnake } from '@/lib/case';
import { pickFromFormData } from '@/lib/form';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { vocabularyWordSchema } from '@/lib/zod/vocabulary-words';
import { VocabularyWord } from '@/types/supabase/vocabulary-words';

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

// TODO: fix for form state
export const createVocabularyWord = async (formData: FormData): Promise<void> => {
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
export const updateVocabularyWord = async (id: number, formData: FormData): Promise<void> => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error('Parsed Error!');
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from(TABLE_NAME).update(toSnake(parsed.data)).eq('id', id);

  if (error) throw new Error(error.message);
};
