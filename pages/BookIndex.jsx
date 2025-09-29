import { BookService } from "../services/book.service.js"

const { useState, useEffect } = React

export function BookIndex() {

    const [books, setBooks] = useState(null)

    useEffect(() => {
        BookService.query()
            .then(setBooks)
            .catch(err => console.log('err:', err))
    }, [])

    if (!books) return <div>Loading...</div>
    console.log(books)
    return (
        <section className="book-index">
            <h1>book Index</h1>
            <div>
                {books.map(book => (
                    <div key={book.id}> 
                    {book.title} - {book.listPrice.amount}€ 
                    </div>
                ))}
            </div>
        </section>
    )
}