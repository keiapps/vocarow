import { Camelize } from '@/types/case';
import { Database } from '@/types/database';

// snake_case Types
export type WordRow = Database['public']['Tables']['words']['Row'];
export type WordInsertRow = Database['public']['Tables']['words']['Insert'];
export type WordUpdateRow = Database['public']['Tables']['words']['Update'];

// camelized Types
export type Word = Camelize<WordRow>;
export type WordUpsert = Camelize<WordInsertRow>;
