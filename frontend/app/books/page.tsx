import { createBook, getBooks } from '@/app/books/action';
import { Main } from '@/components/main';
import { ThemeToggle } from '@/components/theme-toggle';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { BookCard } from './components/book-card';
import { CreateBook } from './components/create-book';
import { InstallApp } from './components/install-app';

/**
 * Books page
 */
export default async function BooksPage() {
  const books = await getBooks();

  return (
    <Main>
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Your Books</h1>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle />
            <InstallApp />
            <CreateBook action={createBook} />
          </div>
        </div>
        {books.length === 0 ? (
          <Card>
            <CardHeader className="text-center">
              <CardTitle>No books yet</CardTitle>
              <CardDescription>Create your first book to get started.</CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <li key={book.id}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Main>
  );
}
