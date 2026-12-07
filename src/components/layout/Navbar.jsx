
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
} from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Our Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">

        {/* Official Brand Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/images/dandon-logo.jpg"
            alt="DANDON PHONE HUB"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            className="text-gray-600 transition hover:text-primary"
          >
            <Search size={21} />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden text-gray-600 transition hover:text-primary sm:block"
          >
            <Heart size={21} />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="text-gray-600 transition hover:text-primary"
          >
            <ShoppingBag size={21} />
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="text-gray-700 md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-600 hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
