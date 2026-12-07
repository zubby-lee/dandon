
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

function PromoBanner() {
  return (
    <section className="bg-white px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-dark via-primary to-blue-500 px-6 py-12 text-white sm:px-10 lg:px-16 lg:py-16">

          {/* Decorative background circles */}
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />

          <div className="absolute -bottom-32 right-32 h-80 w-80 rounded-full border border-white/10" />

          <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">

            {/* Banner text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white">
                <Sparkles size={15} />
                YOUR TECH JOURNEY STARTS HERE
              </span>

              <h2 className="mt-6 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                The Right Gadgets.
                <span className="block text-blue-200">
                  The Right Experience.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
                From everyday essentials to the latest technology,
                discover gadgets that keep you connected, productive
                and entertained.
              </p>

              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-4 text-sm font-bold text-primary-dark transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Our Collection
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* Banner image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute inset-0 rounded-full bg-blue-300/30 blur-3xl" />

              <motion.img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85"
                alt="Modern smartphone and technology"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 mx-auto h-64 w-full rounded-2xl object-cover shadow-2xl shadow-blue-950/30 sm:h-80"
              />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
