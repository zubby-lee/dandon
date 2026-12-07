
import { Link } from 'react-router-dom'
import { MapPin, Phone, ExternalLink } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        <div>
          <h2 className="text-2xl font-extrabold">
            DANDON<span className="text-blue-300">.</span>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-7 text-blue-100">
            Your destination for quality smartphones, gadgets and accessories.
            Shop with confidence and enjoy convenient delivery.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-blue-100">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/locations">Our Locations</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Contact Us</h3>
          <div className="flex flex-col gap-4 text-sm text-blue-100">
            <p className="flex items-start gap-2">
              <MapPin size={18} className="shrink-0" />
              54B New Haven Market Road, Enugu
            </p>
            <p className="flex items-center gap-2">
              <Phone size={18} />
              09157073854
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Follow Us</h3>
          <a
            href="https://www.instagram.com/officialdandon/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-100 transition hover:text-white"
          >
            <ExternalLink size={19} />
            Instagram
          </a>
        </div>

      </div>

      <div className="border-t border-white/15 px-4 py-5 text-center text-xs text-blue-200">
        © {new Date().getFullYear()} DANDON PHONE HUB. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
