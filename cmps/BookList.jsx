
import { BookPreview } from './BookPreview.jsx'

export function BookList({ books , onSelectBookId}) {
  if (!Array.isArray(books)) return <div>No books to display</div>

  return (
    <div className="book-list">
      {books.map(book =>
        <li key={book.id} onClick = {() => onSelectBookId(book.id)}>
          <BookPreview key={book.id} book={book} />
          <section>
            <button onClick = {() => onSelectBookId(book.id)}>Details</button>
          </section>
        </li>
      )}
    </div>
  )
}