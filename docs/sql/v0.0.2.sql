begin;

alter table vocabulary_books rename to books;
alter table vocabulary_words rename to words;

alter table words rename column vocabulary_book_id to book_id;

alter table books rename constraint vocabulary_books_pkey to books_pkey;
alter table words rename constraint vocabulary_words_pkey to words_pkey;
alter table words rename constraint vocabulary_words_vocabulary_book_id_fkey to words_book_id_fkey;

commit;

notify pgrst, 'reload schema';
