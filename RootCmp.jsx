
const { useState } = React

import { Home } from './cmps/Home.jsx'
import { UserPreview } from './cmps/UserPreview.jsx'
import { BookIndex } from './cmps/BookIndex.jsx'
import { About } from './cmps/About.jsx'

export function App() {

    const [page, setPage] = useState('home')


    return (
        <section className="app">
            <header className="app-header">
                <h1>My App</h1>
                <nav className = "app-nav">
                    <a onClick={() => setPage('home')}>Home</a>
                    <a onClick={() => setPage('user')}>User Preview</a>
                    <a onClick={() => setPage('about')}>About</a>
                    <a onClick={() => setPage('book')}>Books</a>
                </nav>
            </header>
            <main>
                {page === 'home' && <Home />}
                {page === 'user' && <UserPreview />}
                {page === 'about' && <About />}
                {page === 'book' && <BookIndex />}
            </main>
        </section>
    )
}