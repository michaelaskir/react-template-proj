import { BookService } from "../services/book.service.js"
import { BookList } from "../cmps/BookList.jsx"
import { BookFilter } from "../cmps/BookFilter.jsx"

const { useState, useEffect , Fragment } = React

export function BookIndex() {

    const [books, setBooks] = useState(null)
    const [filterBy, setFilterBy] = useState(BookService.getDefaultFilter())

    useEffect(() => {
        loadBooks()
    }, [filterBy])

    function loadBooks() {
        BookService.query(filterBy)
            .then(setBooks)
            .catch(err => console.log('Error loading books:', err))
    }

    function onSetFilterBy(newFilter) {
         setFilterBy(prevFilter => ({ ...prevFilter, ...newFilter}))
    }


    if (!books) return <div>Loading...</div>

    return (
        <section className="book-index">
            <h1>Book Index</h1>
                <Fragment>
                    <BookFilter
                        defaultFilter={filterBy}
                        onSetFilterBy={onSetFilterBy}
                    />
                    <BookList
                        books={books}
                    />

                </Fragment>

        </section>
    )
}