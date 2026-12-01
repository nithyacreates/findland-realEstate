import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Listings from './pages/Listings.jsx'

function ScrollManager() {
  const { pathname, hash, search } = useLocation()
  const firstLoad = useRef(true)
  useEffect(() => {
    if (hash) {
      // Small delay lets the page render (and the browser settle) before scrolling.
      const behavior = firstLoad.current ? 'instant' : 'smooth'
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior, block: 'start' })
        firstLoad.current = false
      }, 120)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    firstLoad.current = false
  }, [pathname, hash, search])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
