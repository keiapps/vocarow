import { WordFormState } from './type';

export const INITIAL_WORD_FORM_STATE: WordFormState = {
  commonErrorMessage: '',
  field: {
    word: '',
    meaning: '',
    memo: '',
  },
  fieldErrors: {
    word: [],
    meaning: [],
    memo: [],
  },
};
