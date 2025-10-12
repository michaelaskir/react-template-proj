const { Route, Routes } = ReactRouterDOM
const Router = ReactRouterDOM.HashRouter

const { useState } = React

import { Home } from './pages/Home.jsx'
import { UserPreview } from './pages/UserPreview.jsx'
import { BookIndex } from './pages/BookIndex.jsx'
import { About } from './pages/About.jsx'

import { AppHeader } from './cmps/AppHeader.jsx'
import { BookDetails } from "./cmps/BookDetails.jsx"

export function App() {


    return (
         <Router>
            <AppHeader />
            <main>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/about' element={<About />} />
                    <Route path='/UserPreview' element={<UserPreview />} />

                    <Route path='/book' element={<BookIndex />} />
                    <Route path='/book/:bookId' element={<BookDetails />} />
                </Routes>
            </main>
        </Router>
    )
}