import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Contact from './pages/Contact'
import About from './pages/AboutUs'
import Profile from './pages/Profile'
import Header from './components/Header'
import NotFound from './pages/NotFound'

import MainLayout from './components/MainLayout'
import PlainLayout from './components/PlainLayout'

function App() {
    const [count, setCount] = useState(0)

    return (
        <>
            <div>
                <Routes>
                    <Route element={<PlainLayout />}>
                        <Route path="/" element={<Home />} />
                    </Route>
                    <Route element={<MainLayout />}>
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/profile/:id" element={<Profile />} />
                    </Route>
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>

        </>
    )
}

export default App
