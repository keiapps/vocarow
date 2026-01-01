'use server';

import { redirect } from 'next/navigation';

import { authSchema } from '@/lib/schema';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { pickFromFormData } from '@/lib/zod';

const schema = authSchema;

export const signIn = async (formData: FormData) => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    return { error: 'Invalid input' };
  }

  const { email, password } = parsed.data;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect('/books');
};

export const signUp = async (formData: FormData) => {
  const input = pickFromFormData(formData, schema);
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    return { error: 'Invalid input' };
  }

  const { email, password } = parsed.data;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect('/books');
};
