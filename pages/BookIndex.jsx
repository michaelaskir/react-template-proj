import { BookService } from "../services/book.service.js"
import { BookList } from "../cmps/BookList.jsx"

const { useState, useEffect } = React

export function BookIndex() {

    const [books, setBooks] = useState(null)

    useEffect(() => {
        BookService.query()
            .then(setBooks)
            .catch(err => console.log('err:', err))
    }, [])

    console.log(books)
    if (!books) return <div>Loading...</div>
    return (
        <section className="book-index">
            <h1>book Index</h1>
            <div>
            <BookList books={books}/> 
            </div>
        </section>
    )
}