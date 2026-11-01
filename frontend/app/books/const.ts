import { BookFormState } from './type';

export const INITIAL_BOOK_FORM_STATE: BookFormState = {
  commonErrorMessage: '',
  field: {
    title: '',
    description: '',
  },
  fieldErrors: {
    title: [],
    description: [],
  },
};
