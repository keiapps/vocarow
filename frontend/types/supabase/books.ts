import { Camelize } from '@/types/case';
import { Database } from '@/types/database';
import { Word } from '@/types/supabase/words';

// snake_case Types
export type BookRow = Database['public']['Tables']['books']['Row'];
export type BookInsertRow = Database['public']['Tables']['books']['Insert'];
export type BookUpdateRow = Database['public']['Tables']['books']['Update'];

// camelized Types
export type Book = Camelize<BookRow>;
export type BookUpsert = Camelize<BookInsertRow>;
export type BookWithWordCount = Book & { wordCount: number };
export type BookWithWords = Book & { words: Word[] };
