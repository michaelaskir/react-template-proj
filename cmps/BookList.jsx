
import { BookPreview } from './BookPreview.jsx'

export function BookList({ books }) {
  if (!Array.isArray(books)) return <div>No books to display</div>

  return (
    <div className="book-list">
      {books.map(book => (
        <BookPreview key={book.id} book={book} />
      ))}
    </div>
  )
}