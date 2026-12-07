
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Truck,
  Headphones,
  ShoppingBag,
} from 'lucide-react'

const benefits = [
  {
    id: 1,
    icon: ShieldCheck,
    title: 'Quality Gadgets',
    description:
      'Explore a range of smartphones, electronics and accessories selected to meet your everyday technology needs.',
  },
  {
    id: 2,
    icon: Truck,
    title: 'Nationwide Delivery',
    description:
      'Shop from wherever you are and enjoy convenient delivery options across Nigeria.',
  },
  {
    id: 3,
    icon: Headphones,
    title: 'Customer Support',
    description:
      'Need assistance? Get in touch with our team for help with your shopping enquiries.',
  },
  {
    id: 4,
    icon: ShoppingBag,
    title: 'Convenient Shopping',
    description:
      'Discover your favourite gadgets and explore our collection from the comfort of your home.',
  },
]

function WhyChooseUs() {
  return (
    <section className="bg-white px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            The DANDON experience
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary-dark sm:text-4xl">
            Why Shop With Us?
          </h2>

          <p className="mt-4 text-sm leading-7 text-text-muted sm:text-base">
            We're here to make finding and shopping for your
            favourite gadgets a convenient experience.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group rounded-2xl border border-gray-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-primary-dark">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-text-muted">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
