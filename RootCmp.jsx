
const { useState } = React

import { Home } from './pages/Home.jsx'
import { UserPreview } from './pages/UserPreview.jsx'
import { BookIndex } from './pages/BookIndex.jsx'
import { About } from './pages/About.jsx'

export function App() {

    const [page, setPage] = useState('home')


    return (
        <section className="app">
            <header className="app-header">
                <h1>My App</h1>
                <nav className = "app-nav">
                    <a onClick={() => setPage('home')}>Home</a>
                    <a onClick={() => setPage('book')}>Books</a>
                    <a onClick={() => setPage('user')}>User Preview</a>
                    <a onClick={() => setPage('about')}>About</a>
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