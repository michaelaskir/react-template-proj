
import { BookPreview } from './BookPreview.jsx'
const { Link } = ReactRouterDOM

export function BookList({ books }) {
  if (!Array.isArray(books)) return <div>No books to display</div>

  return (
    <div className="book-list">
      {books.map(book =>

        <li key={book.id}>
          <Link to={`/book/${book.id}`}>
            <BookPreview key={book.id} book={book} />
          </Link>
          <section>
            <Link to={`/book/${book.id}`}><button><i className="fa-solid fa-circle-info"></i>Details</button></Link>
          </section>
        </li>
      )}
    </div>
  )
}