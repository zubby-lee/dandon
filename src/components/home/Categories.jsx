
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const categories = [
  {
    name: 'Smartphones',
    description: 'Explore the latest mobile phones',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85',
    slug: 'smartphones',
  },
  {
    name: 'Laptops',
    description: 'Power your work and creativity',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85',
    slug: 'laptops',
  },
  {
    name: 'Accessories',
    description: 'The essentials for your devices',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85',
    slug: 'accessories',
  },
  {
    name: 'Smartwatches',
    description: 'Technology at your fingertips',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85',
    slug: 'smartwatches',
  },
  {
    name: 'Gaming',
    description: 'Level up your gaming experience',
    image:
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=85',
    slug: 'gaming',
  },
  {
    name: 'Tablets',
    description: 'More room for everything you do',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85',
    slug: 'tablets',
  },
]

function Categories() {
  return (
    <section className="bg-white px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Explore our collection
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary-dark sm:text-4xl">
              Shop by Category
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
              Find the technology you need, all in one place.
              Explore our range of gadgets and accessories.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
          >
            View all categories
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/shop?category=${category.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/10"
            >
              {/* Category image */}
              <div className="overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-56"
                />
              </div>

              {/* Category details */}
              <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
                <div>
                  <h3 className="text-sm font-bold text-primary-dark sm:text-lg">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-text-muted sm:text-sm">
                    {category.description}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Categories
