import { Camelize } from '@/types/case';
import { Database } from '@/types/database';

// snake_case Types
export type VocabularyWordRow = Database['public']['Tables']['vocabulary_words']['Row'];
export type VocabularyWordInsertRow = Database['public']['Tables']['vocabulary_words']['Insert'];
export type VocabularyWordUpdateRow = Database['public']['Tables']['vocabulary_words']['Update'];

// camelized Types
export type VocabularyWord = Camelize<VocabularyWordRow>;
export type VocabularyWordUpsert = Camelize<VocabularyWordInsertRow>;
