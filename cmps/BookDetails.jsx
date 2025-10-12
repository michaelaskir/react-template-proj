const { useParams, useNavigate,Link } = ReactRouterDOM

import { BookService } from "../services/book.service.js"

const { useState, useEffect } = React

export function BookDetails({ bookId, onBack }) {
    const [book, setBook] = useState(null)

    const params = useParams()
     const navigate = useNavigate()


    useEffect(() => {
        loadBook()
    }, [])


    function loadBook() {
        BookService.get(params.bookId)
            .then(setBook)
            .catch(err => console.log('Error loading book:', err))
    }

      function onBack() {
        navigate('/book')
    }

    if (!book) return <div>Loading book details...</div>

    const { title, subtitle, authors, publishedDate, pageCount, categories, thumbnail, listPrice, description } = book

    return (
        <section className="book-details container">
          <button className="back-btn" onClick={onBack}>Back</button>
            <div className="book-details-content">
                <img className="book-details-img" src={thumbnail} alt={title} />
                <div className="book-details-info">
                    <h1>{title}</h1>
                    <h3>{subtitle}</h3>
                    <p>Authors: {authors.join(', ')}</p>
                    <p>Published: {publishedDate}</p>
                    <p>Pages: {pageCount}</p>
                    <p>Category: {categories.join(', ')}</p>
                    <p>Description: {description}</p>
                    <p className="book-price">
                        Price: {listPrice.amount} {listPrice.currencyCode}
                        {listPrice.isOnSale && <span className="on-sale"> 🔥 On Sale!</span>}
                    </p>
                </div>
            </div>
        </section>
    )
}