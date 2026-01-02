import { AuthFormState } from './type';

export const AUTH_TABS = {
  signIn: 'signin',
  signUp: 'signup',
} as const;

export const INITIAL_AUTH_FORM_STATE: AuthFormState = {
  commonErrorMessage: '',
  field: {
    email: '',
    password: '',
  },
  fieldErrors: {
    email: [],
    password: [],
  },
};
