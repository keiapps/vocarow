'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import z from 'zod';

import { toCamel, toSnake } from '@/lib/case';
import { pickFromFormData } from '@/lib/form';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { bookSchema } from '@/lib/zod/books';
import { Book, BookWithWordCount } from '@/types/supabase/books';

import { INITIAL_BOOK_FORM_STATE } from './const';
import { BookFormState } from './type';

const TABLE_NAME = 'books';
const schema = bookSchema;
type FormState = BookFormState;

type BookWithCountedWords = Book & { words: { count: number }[] };

export const getBooks = async (): Promise<BookWithWordCount[]> => {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*, words(count)')
    .eq('user_id', user.id)
    // Leaves archived words out of the count, but keeps books without other words
    .eq('words.is_archived', false)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);

  return toCamel<BookWithCountedWords[]>(data ?? []).map(({ words, ...book }) => ({
    ...book,
    wordCount: words[0]?.count ?? 0,
  }));
};

export const createBook = async (_prevState: FormState, formData: FormData): Promise<FormState> => {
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

  const result = await supabase
    .from(TABLE_NAME)
    .insert(toSnake({ ...data, description: data.description || null, userId: user.id }));

  // Database Error
  if (result.error) {
    return {
      commonErrorMessage: result.error.message,
      field: data,
      fieldErrors: {},
    };
  }

  revalidatePath('/books');

  return { ...INITIAL_BOOK_FORM_STATE, isSuccess: true };
};

export const updateBook = async (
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

  const result = await supabase
    .from(TABLE_NAME)
    .update(
      toSnake({
        ...data,
        description: data.description || null,
        updatedAt: new Date().toISOString(),
      }),
    )
    .eq('id', id)
    .eq('user_id', user.id)
    .select('id')
    .maybeSingle();

  // Database Error
  // A book of another user or an update blocked by RLS returns no row instead of an error
  if (result.error || !result.data) {
    return {
      commonErrorMessage: result.error?.message ?? 'Failed to update the book',
      field: data,
      fieldErrors: {},
    };
  }

  revalidatePath('/books');
  revalidatePath(`/books/${id}`);

  return { ...INITIAL_BOOK_FORM_STATE, isSuccess: true };
};

export const deleteBook = async (id: string): Promise<{ errorMessage?: string }> => {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/auth');

  // The words of the book are deleted together by the cascade on words.book_id
  const result = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)
    .select('id')
    .maybeSingle();

  // A book of another user or a delete blocked by RLS returns no row instead of an error
  if (result.error || !result.data) {
    return { errorMessage: result.error?.message ?? 'Failed to delete the book' };
  }

  revalidatePath('/books');
  redirect('/books');
};
