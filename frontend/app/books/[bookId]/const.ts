import { WordFormState } from './type';

export const INITIAL_WORD_FORM_STATE: WordFormState = {
  commonErrorMessage: '',
  field: {
    front: '',
    back: '',
    memo: '',
  },
  fieldErrors: {
    front: [],
    back: [],
    memo: [],
  },
};
