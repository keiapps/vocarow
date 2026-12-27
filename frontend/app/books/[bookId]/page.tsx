import { notFound } from 'next/navigation';

import { deleteBook, updateBook } from '@/app/books/action';
import { Main } from '@/components/main';

import { createWord, deleteWord, getBookWithWords, updateWord, updateWordArchived } from './action';
import { BookDetail } from './components/book-detail';

type Props = {
  params: Promise<{ bookId: string }>;
};

/**
 * Book page
 */
export default async function BookPage({ params }: Props) {
  const { bookId } = await params;
  const book = await getBookWithWords(bookId);

  if (!book) notFound();

  return (
    <Main>
      <BookDetail
        book={book}
        createWordAction={createWord.bind(null, book.id)}
        updateBookAction={updateBook.bind(null, book.id)}
        updateWordAction={updateWord}
        archiveWordAction={updateWordArchived}
        deleteBookAction={deleteBook.bind(null, book.id)}
        deleteWordAction={deleteWord}
      />
    </Main>
  );
}
