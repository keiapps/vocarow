import { Camelize } from '../case';
import { Database } from '../database';

// snake_case Types
export type VocabularyWordRow = Database['public']['Tables']['vocabulary_words']['Row'];
export type VocabularyWordInsertRow = Database['public']['Tables']['vocabulary_words']['Insert'];
export type VocabularyWordUpdateRow = Database['public']['Tables']['vocabulary_words']['Update'];

// camelized Types
export type VocabularyWord = Camelize<VocabularyWordRow>;
export type VocabularyWordInsert = Camelize<VocabularyWordInsertRow>;
export type VocabularyWordUpdate = Camelize<VocabularyWordUpdateRow>;
