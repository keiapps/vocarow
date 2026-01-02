export type FormState<T, U> = {
  commonErrorMessage?: string;
  field: T;
  fieldErrors?: U;
};
