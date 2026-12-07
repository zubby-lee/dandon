
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Truck, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-primary-light via-white to-blue-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">

        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
            Your trusted gadget destination
          </span>

          <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-primary-dark sm:text-5xl lg:text-6xl">
            Find Your Next
            <span className="block text-primary">
              Favourite Gadget.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-text-muted sm:text-lg">
            Discover smartphones, laptops, smartwatches and everyday
            tech essentials. Get the gadgets you love with a shopping
            experience designed around you.
          </p>

          {/* Call-to-action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-xl"
            >
              Shop Now
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-white px-6 py-4 text-sm font-semibold text-primary-dark transition-all duration-300 hover:border-primary hover:bg-primary-light"
            >
              Explore Gadgets
            </Link>
          </div>

          {/* Shopping benefits */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-blue-200 pt-6">

            <div className="flex flex-col gap-2">
              <Truck size={22} className="text-primary" />
              <p className="text-xs font-semibold text-primary-dark sm:text-sm">
                Nationwide Delivery
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <ShieldCheck size={22} className="text-primary" />
              <p className="text-xs font-semibold text-primary-dark sm:text-sm">
                Quality Gadgets
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Headphones size={22} className="text-primary" />
              <p className="text-xs font-semibold text-primary-dark sm:text-sm">
                Customer Support
              </p>
            </div>

          </div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute left-1/2 top-1/2 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/50 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-3 shadow-2xl shadow-blue-900/10 backdrop-blur-sm">
            <img
              src="https://www.shutterstock.com/image-photo/apple-ecosystem-devices-including-iphone-260nw-2796149443.jpg"
              alt="Smartphone showcasing modern mobile technology"
              className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[450px]"
            />
          </div>

          {/* Floating information card */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:-left-8 sm:p-5"
          >
            <p className="text-xs font-medium text-text-muted">
              Upgrade your everyday
            </p>
            <p className="mt-1 text-sm font-bold text-primary-dark sm:text-base">
              Technology made exciting.
            </p>
          </motion.div>

          <div className="absolute -right-2 -top-5 rounded-xl bg-primary px-4 py-3 text-white shadow-lg sm:-right-5">
            <p className="text-xs font-medium text-blue-100">
              Discover more
            </p>
            <p className="text-sm font-bold">
              Gadgets & Accessories
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero
