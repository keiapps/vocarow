import { getVocabularyBooks } from '@/app/books/action';

export default async function BooksPage() {
  const books = await getVocabularyBooks();

  return (
    <div style={{ maxWidth: 720, margin: '80px auto' }}>
      <h1>Books</h1>
      <div className="w-full">
        <h2 className="text-2xl font-bold mb-4">Vocabulary Books</h2>
        <div className="space-y-2">
          {books.map((book) => (
            <div
              key={book.id}
              className="p-4 border rounded-lg border-zinc-200 dark:border-zinc-800"
            >
              <p className="font-semibold">{book.title}</p>
            </div>
          ))}
        </div>
      </div>
      <p>This is the books page.</p>
    </div>
  );
}
