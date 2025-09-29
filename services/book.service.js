import { utilService } from './util.service.js'
import { storageService } from './async-storage.service.js'

const book_KEY = 'bookDB'
// localStorage.removeItem('bookDB'

var gFilterBy = { txt: '', minSpeed: 0 }

_createBooks()

export const BookService = {
    query,
    get,
    remove,
    save,
    getEmptybook,
    getNextbookId,
    getFilterBy,
    setFilterBy
}

function query() {
    return storageService.query(book_KEY)
        .then(books => {
            if (gFilterBy.txt) {
                const regex = new RegExp(gFilterBy.txt, 'i')
                books = books.filter(book => regex.test(book.vendor))
            }
            if (gFilterBy.minSpeed) {
                books = books.filter(book => book.maxSpeed >= gFilterBy.minSpeed)
            }
            return books
        })
}

function get(bookId) {
    return storageService.get(book_KEY, bookId)
}

function remove(bookId) {
    return storageService.remove(book_KEY, bookId)
}

function save(book) {
    if (book.id) {
        return storageService.put(book_KEY, book)
    } else {
        return storageService.post(book_KEY, book)
    }
}

function getEmptybook(vendor = '', maxSpeed = 0) {
    return { id: '', vendor, maxSpeed }
}

function getFilterBy() {
    return { ...gFilterBy }
}

function setFilterBy(filterBy = {}) {
    if (filterBy.txt !== undefined) gFilterBy.txt = filterBy.txt
    if (filterBy.minSpeed !== undefined) gFilterBy.minSpeed = filterBy.minSpeed
    return gFilterBy
}

function getNextbookId(bookId) {
    return storageService.query(book_KEY)
        .then(books => {
            let nextbookIdx = books.findIndex(book => book.id === bookId) + 1
            if (nextbookIdx === books.length) nextbookIdx = 0
            return books[nextbookIdx].id
        })
}

function _createBooks() {
    const ctgs = ['Love', 'Fiction', 'Poetry', 'Computers', 'Religion']
    const books = utilService.loadFromStorage(book_KEY) || []

    if (books && books.length) return

    for (let i = 0; i < 3; i++) {
        const book = {
            id: utilService.makeId(),
            title: utilService.makeLorem(2),
            subtitle: utilService.makeLorem(4),
            authors: [
                utilService.makeLorem(1)
            ],
            publishedDate: utilService.getRandomIntInclusive(1950, 2024),
            description: utilService.makeLorem(20),
            pageCount: utilService.getRandomIntInclusive(20, 600),
            categories: [ctgs[utilService.getRandomIntInclusive(0, ctgs.length - 1)]],
            thumbnail: `/assets/booksImages/${i + 1}.jpg`,
            language: "en",
            listPrice: {
                amount: utilService.getRandomIntInclusive(80, 500),
                currencyCode: "EUR",
                isOnSale: Math.random() > 0.7
            },
            reviews: []
        }
        books.push(book)
    }
    utilService.saveToStorage(book_KEY, books)

}

// function _createbook() {
//     book = {
//         id: utilService.makeId(),
//         title: "metus hendrerit",
//         description: "placerat nisi sodales suscipit tellus",
//         thumbnail: "http://ca.org/books-photos/20.jpg",
//         listPrice: {
//             amount: 109,
//             currencyCode: "EUR",
//             isOnSale: false
//         }
//     }
//     return book
// }