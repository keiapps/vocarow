'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import z from 'zod';

import { toCamel, toSnake } from '@/lib/case';
import { pickFromFormData } from '@/lib/form';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { wordSchema } from '@/lib/zod/words';
import { BookWithWords } from '@/types/supabase/books';

import { INITIAL_WORD_FORM_STATE } from './const';
import { WordFormState } from './type';

const TABLE_NAME = 'words';
const BOOK_TABLE_NAME = 'books';
const schema = wordSchema;
type FormState = WordFormState;

export const getBookWithWords = async (id: string): Promise<BookWithWords | null> => {
  if (!z.uuid().safeParse(id).success) return null;

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  const { data, error } = await supabase
    .from(BOOK_TABLE_NAME)
    .select(`*, ${TABLE_NAME}(*)`)
    .eq('id', id)
    .eq('user_id', user.id)
    .order('created_at', { referencedTable: TABLE_NAME, ascending: true })
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data && toCamel<BookWithWords>(data);
};

export const createWord = async (
  bookId: string,
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> => {
  const input = pickFromFormData(formData, schema);
  const { success, data, error } = schema.safeParse(input);

  // Validation Error
  if (!success) {
    return {
      commonErrorMessage: '',
      field: input as FormState['field'],
      fieldErrors: z.flattenError(error).fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  // Only the owner of the book can add words to it
  const book = await supabase
    .from(BOOK_TABLE_NAME)
    .select('id')
    .eq('id', bookId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (book.error || !book.data) {
    return {
      commonErrorMessage: book.error?.message ?? 'Book not found',
      field: data,
      fieldErrors: {},
    };
  }

  const result = await supabase
    .from(TABLE_NAME)
    .insert(toSnake({ ...data, memo: data.memo || null, bookId }));

  // Database Error
  if (result.error) {
    return {
      commonErrorMessage: result.error.message,
      field: data,
      fieldErrors: {},
    };
  }

  revalidatePath(`/books/${bookId}`);
  revalidatePath('/books');

  return { ...INITIAL_WORD_FORM_STATE, isSuccess: true };
};

export const updateWordMemorized = async (
  id: string,
  isMemorized: boolean,
): Promise<{ errorMessage?: string }> => {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  // Only the owner of the book can update its words
  const word = await supabase
    .from(TABLE_NAME)
    .select('book_id, books!inner(user_id)')
    .eq('id', id)
    .eq('books.user_id', user.id)
    .maybeSingle();

  if (word.error || !word.data) {
    return { errorMessage: word.error?.message ?? 'Word not found' };
  }

  const now = new Date().toISOString();
  const result = await supabase
    .from(TABLE_NAME)
    .update(toSnake({ isMemorized, memorizedAt: isMemorized ? now : null, updatedAt: now }))
    .eq('id', id)
    .select('id')
    .maybeSingle();

  // An update blocked by RLS returns no row instead of an error
  if (result.error || !result.data) {
    return { errorMessage: result.error?.message ?? 'Failed to update the word' };
  }

  revalidatePath(`/books/${word.data.book_id}`);

  return {};
};

export const updateWordArchived = async (
  id: string,
  isArchived: boolean,
): Promise<{ errorMessage?: string }> => {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  // Only the owner of the book can update its words
  const word = await supabase
    .from(TABLE_NAME)
    .select('book_id, books!inner(user_id)')
    .eq('id', id)
    .eq('books.user_id', user.id)
    .maybeSingle();

  if (word.error || !word.data) {
    return { errorMessage: word.error?.message ?? 'Word not found' };
  }

  const result = await supabase
    .from(TABLE_NAME)
    .update(toSnake({ isArchived, updatedAt: new Date().toISOString() }))
    .eq('id', id)
    .select('id')
    .maybeSingle();

  // An update blocked by RLS returns no row instead of an error
  if (result.error || !result.data) {
    return { errorMessage: result.error?.message ?? 'Failed to update the word' };
  }

  revalidatePath(`/books/${word.data.book_id}`);
  revalidatePath('/books');

  return {};
};

export const updateWord = async (
  id: string,
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> => {
  const input = pickFromFormData(formData, schema);
  const { success, data, error } = schema.safeParse(input);

  // Validation Error
  if (!success) {
    return {
      commonErrorMessage: '',
      field: input as FormState['field'],
      fieldErrors: z.flattenError(error).fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  // Only the owner of the book can update its words
  const word = await supabase
    .from(TABLE_NAME)
    .select('book_id, books!inner(user_id)')
    .eq('id', id)
    .eq('books.user_id', user.id)
    .maybeSingle();

  if (word.error || !word.data) {
    return {
      commonErrorMessage: word.error?.message ?? 'Word not found',
      field: data,
      fieldErrors: {},
    };
  }

  const result = await supabase
    .from(TABLE_NAME)
    .update(toSnake({ ...data, memo: data.memo || null, updatedAt: new Date().toISOString() }))
    .eq('id', id)
    .select('id')
    .maybeSingle();

  // Database Error
  // An update blocked by RLS returns no row instead of an error
  if (result.error || !result.data) {
    return {
      commonErrorMessage: result.error?.message ?? 'Failed to update the word',
      field: data,
      fieldErrors: {},
    };
  }

  revalidatePath(`/books/${word.data.book_id}`);

  return { ...INITIAL_WORD_FORM_STATE, isSuccess: true };
};

export const deleteWord = async (id: string): Promise<{ errorMessage?: string }> => {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  // Only the owner of the book can delete its words
  const word = await supabase
    .from(TABLE_NAME)
    .select('book_id, books!inner(user_id)')
    .eq('id', id)
    .eq('books.user_id', user.id)
    .maybeSingle();

  if (word.error || !word.data) {
    return { errorMessage: word.error?.message ?? 'Word not found' };
  }

  const result = await supabase.from(TABLE_NAME).delete().eq('id', id).select('id').maybeSingle();

  // A delete blocked by RLS returns no row instead of an error
  if (result.error || !result.data) {
    return { errorMessage: result.error?.message ?? 'Failed to delete the word' };
  }

  revalidatePath(`/books/${word.data.book_id}`);
  revalidatePath('/books');

  return {};
};
