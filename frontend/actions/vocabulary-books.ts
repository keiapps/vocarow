'use server';

import { toCamel, toSnake } from '@/lib/case';
import { createSupabseServerClient } from '@/lib/supabase/server';

import type {
  VocabularyBook,
  VocabularyBookInsert,
  VocabularyBookUpdate,
} from '@/types/api/vocabulary-books';

export const getVocabularyBooks = async (): Promise<VocabularyBook[]> => {
  const supabase = await createSupabseServerClient();

  const { data, error } = await supabase
    .from('vocabulary_books')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);

  return toCamel<VocabularyBook[]>(data ?? []);
};

export const createVocabularyBook = async (input: VocabularyBookInsert): Promise<void> => {
  const supabase = await createSupabseServerClient();

  const { error } = await supabase.from('vocabulary_books').insert(toSnake(input));

  if (error) throw new Error(error.message);
};

export const updateVocabularyBook = async (
  id: number,
  input: VocabularyBookUpdate,
): Promise<void> => {
  const supabase = await createSupabseServerClient();

  const { error } = await supabase.from('vocabulary_books').update(toSnake(input)).eq('id', id);

  if (error) throw new Error(error.message);
};
