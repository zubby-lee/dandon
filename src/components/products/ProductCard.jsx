
import { useState } from 'react'
import { Heart, ShoppingCart, Check } from 'lucide-react'
import formatCurrency from '../../utils/formatCurrency'

function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const discount = product.oldPrice
    ? Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
      )
    : null

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10">

      {/* Product image */}
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64"
        />

        {/* Product badge */}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}

        {/* Discount badge */}
        {discount && (
          <span className="absolute bottom-3 left-3 rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition ${
            isWishlisted
              ? 'text-red-500'
              : 'text-gray-500 hover:text-red-500'
          }`}
        >
          <Heart
            size={19}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Product information */}
      <div className="p-4">
        <p className="text-xs font-medium text-text-muted">
          {product.category}
        </p>

        <h3 className="mt-2 line-clamp-1 text-sm font-bold text-primary-dark sm:text-base">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-base font-extrabold text-primary-dark">
            {formatCurrency(product.price)}
          </span>

          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.oldPrice)}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button
          type="button"
          onClick={() => setIsAdded(!isAdded)}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold transition-all duration-300 sm:text-sm ${
            isAdded
              ? 'bg-green-50 text-green-700'
              : 'bg-primary-light text-primary-dark hover:bg-primary hover:text-white'
          }`}
        >
          {isAdded ? (
            <>
              <Check size={17} />
              Added (demo)
            </>
          ) : (
            <>
              <ShoppingCart size={17} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
