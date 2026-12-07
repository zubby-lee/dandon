
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import products from '../../data/products'
import ProductCard from '../products/ProductCard'

function FeaturedProducts() {
  return (
    <section className="bg-gray-50 px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Sparkles size={15} />
              Handpicked for you
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary-dark sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
              Explore some of the gadgets and tech essentials
              we're showcasing in our store.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
          >
            Explore all products
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Demo catalogue notice */}
        <p className="mb-5 text-xs text-text-muted">
          Prototype catalogue — products, images and prices are illustrative.
        </p>

        {/* Product grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedProducts
