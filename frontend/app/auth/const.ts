import { AuthFormState } from './type';

export const AUTH_TABS = {
  signIn: 'signin',
  signUp: 'signup',
} as const;

// Set to false to turn off sign up in the app
export const IS_SIGN_UP_ENABLED: boolean = true;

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
