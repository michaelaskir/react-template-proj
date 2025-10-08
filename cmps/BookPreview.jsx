export function BookPreview({ book }) {
    const { title, subtitle, authors, publishedDate, pageCount, categories, thumbnail, listPrice } = book

    return (
        <div className="book-preview">
            <img className="book-thumbnail" src={thumbnail} alt={title} />
            <div className="book-info">
                <h2 className="book-title">{title}</h2>
                <h4 className="book-subtitle">{subtitle}</h4>
                <p className="book-authors"><strong>Authors:</strong> {authors.join(', ')}</p>
                <p className="book-categories"><strong>Categories:</strong> {categories.join(', ')}</p>
                <p className="book-price">
                    <strong>Price:</strong> {listPrice.amount} {listPrice.currencyCode}
                    {listPrice.isOnSale && <span className="on-sale"> 🔥 On Sale!</span>}
                </p>
            </div>
        </div>
    )
}