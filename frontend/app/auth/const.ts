import { AuthFormState } from './type';

export const AUTH_TABS = {
  signIn: 'signin',
  signUp: 'signup',
} as const;

// TODO: set to true to re-enable sign up
export const IS_SIGN_UP_ENABLED: boolean = false;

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
