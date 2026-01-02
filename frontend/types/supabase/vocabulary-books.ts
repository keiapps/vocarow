import { Camelize } from '@/types/case';
import { Database } from '@/types/database';

// snake_case Types
export type VocabularyBookRow = Database['public']['Tables']['vocabulary_books']['Row'];
export type VocabularyBookInsertRow = Database['public']['Tables']['vocabulary_books']['Insert'];
export type VocabularyBookUpdateRow = Database['public']['Tables']['vocabulary_books']['Update'];

// camelized Types
export type VocabularyBook = Camelize<VocabularyBookRow>;
export type VocabularyBookUpsert = Camelize<VocabularyBookInsertRow>;
