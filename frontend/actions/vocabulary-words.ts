'use server';

import { toCamel, toSnake } from '@/lib/case';
import { createSupabseServerClient } from '@/lib/supabase/server';

import type {
  VocabularyWord,
  VocabularyWordInsert,
  VocabularyWordUpdate,
} from '@/types/api/vocabulary-words';

export const getVocabularyWords = async (vocabularyBookId: number): Promise<VocabularyWord[]> => {
  const supabase = await createSupabseServerClient();

  const { data, error } = await supabase
    .from('vocabulary_words')
    .select('*')
    .eq('vocabulary_book_id', vocabularyBookId)
    .order('created_at', { ascending: true });

  if (error) throw new Error(error.message);

  return toCamel<VocabularyWord[]>(data ?? []);
};

export const createVocabularyWord = async (input: VocabularyWordInsert): Promise<void> => {
  const supabase = await createSupabseServerClient();

  const { error } = await supabase.from('vocabulary_words').insert(toSnake(input));

  if (error) throw new Error(error.message);
};

export const updateVocabularyWord = async (
  id: number,
  input: VocabularyWordUpdate,
): Promise<void> => {
  const supabase = await createSupabseServerClient();

  const { error } = await supabase.from('vocabulary_words').update(toSnake(input)).eq('id', id);

  if (error) throw new Error(error.message);
};
