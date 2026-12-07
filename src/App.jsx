import { Routes, Route, useLocation, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Footer from './components/Footer.jsx'
import LovedPanel from './components/LovedPanel.jsx'
import Home from './pages/Home.jsx'
import Collection from './pages/Collection.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import ThankYou from './pages/ThankYou.jsx'
import { Chapters, House, Journals, Contact, Account, NotFound } from './pages/Others.jsx'
const ProductRoute = () => <Product key={useParams().slug} />
export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ivory focus:p-3">Skip to content</a>
    <Header /><LovedPanel />
    <main id="main">
      <ErrorBoundary key={pathname}><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wardrobe" element={<Collection />} />
        <Route path="/collections/:cat" element={<Collection />} />
        <Route path="/wardrobe/:slug" element={<ProductRoute />} />
        <Route path="/bag" element={<Cart />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thank-you/:id" element={<ThankYou />} />
        <Route path="/new-chapters" element={<Chapters />} />
        <Route path="/the-house" element={<House />} />
        <Route path="/journals" element={<Journals />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/account" element={<Account />} />
        <Route path="*" element={<NotFound />} />
      </Routes></ErrorBoundary>
    </main>
    <Footer />
  </>)
}
