import Home from './pages/Home'

import { Routes, Route } from 'react-router-dom'

import AnnouncementBar from './components/layout/AnnouncementBar'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

function Shop() {
  return <main className="min-h-screen p-10">Shop page coming soon...</main>
}

function Locations() {
  return <main className="min-h-screen p-10">Locations page coming soon...</main>
}

function Contact() {
  return <main className="min-h-screen p-10">Contact page coming soon...</main>
}

function Wishlist() {
  return <main className="min-h-screen p-10">Wishlist coming soon...</main>
}

function Cart() {
  return <main className="min-h-screen p-10">Shopping cart coming soon...</main>
}

function App() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
