import { BookService } from "../services/book.service.js"
import { BookList } from "../cmps/BookList.jsx"
import { BookDetails } from "../cmps/BookDetails.jsx"

const { useState, useEffect } = React

export function BookIndex() {

    const [books, setBooks] = useState(null)
    const [selectedBookId, setSelectedBookId] = useState(null)

    useEffect(() => {
        BookService.query()
            .then(setBooks)
            .catch(err => console.log('err:', err))
    }, [])

    function onSelectBookId(BookId) {
        setSelectedBookId(BookId)
    }

    console.log(books)
    if (!books) return <div>Loading...</div>
    return (
        <section className="book-index">
            <h1>book Index</h1>
            {selectedBookId
                ? <BookDetails
                    onBack={() => setSelectedBookId(null)}
                    bookId={selectedBookId}
                />
                : <div>
                    <BookList
                        books={books}
                        onSelectBookId={onSelectBookId} />
                </div>
            }

        </section>
    )
}