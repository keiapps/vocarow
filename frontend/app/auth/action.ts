'use server';

import { redirect } from 'next/navigation';
import z from 'zod';

import { pickFromFormData } from '@/lib/form';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { authSchema } from '@/lib/zod/auth';

import { INITIAL_AUTH_FORM_STATE, IS_SIGN_UP_ENABLED } from './const';
import { AuthFormState } from './type';

const schema = authSchema;
type FormState = AuthFormState;

export const signIn = async (_prevState: FormState, formData: FormData): Promise<FormState> => {
  console.log('signIn called');
  const input = pickFromFormData(formData, schema);
  const { success, data, error } = authSchema.safeParse(input);

  // Validation Error
  if (!success) {
    console.log('validation error');
    return {
      commonErrorMessage: '',
      field: input as FormState['field'],
      fieldErrors: z.flattenError(error).fieldErrors,
    };
  }

  const { email, password } = data;
  const supabase = await createSupabaseServerClient();
  const result = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  // Auth Error
  if (result.error) {
    console.log('auth error');
    return {
      fieldErrors: {},
      field: data,
      commonErrorMessage: result.error.message,
    };
  }

  redirect('/books');
};

export const signUp = async (_prevState: FormState, formData: FormData): Promise<FormState> => {
  console.log('signUp called');

  // Sign up disabled
  if (!IS_SIGN_UP_ENABLED) {
    console.log('sign up disabled');
    return {
      ...INITIAL_AUTH_FORM_STATE,
      commonErrorMessage: 'Sign up is currently disabled',
    };
  }

  const input = pickFromFormData(formData, schema);

  const { success, data, error } = authSchema.safeParse(input);
  // Validation Error
  if (!success) {
    console.log('validation error');
    return {
      commonErrorMessage: '',
      field: input as FormState['field'],
      fieldErrors: z.flattenError(error).fieldErrors,
    };
  }

  const { email, password } = data;
  const supabase = await createSupabaseServerClient();
  const result = await supabase.auth.signUp({
    email,
    password,
  });

  // Auth Error
  if (result.error) {
    console.log('auth error');
    return {
      commonErrorMessage: result.error.message,
      field: data,
      fieldErrors: {},
    };
  }

  redirect('/books');
};
