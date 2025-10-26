'use client'

import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import toast from 'react-hot-toast'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  isNew: boolean
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product)
    toast.success(`تم إضافة ${product.name} إلى السلة! 🎉`, {
      duration: 3000,
      icon: '🛒',
    })
  }

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast.success(`تم إزالة ${product.name} من المفضلة`, {
        icon: '💔',
        duration: 2000,
      })
    } else {
      addToWishlist(product)
      toast.success(`تم إضافة ${product.name} للمفضلة`, {
        icon: '❤️',
        duration: 2000,
      })
    }
  }

  return (
    <div 
      id={`product-${product.id}`}
      className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all group"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {product.isNew && (
          <span className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold z-10">
            جديد
          </span>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2 left-2 p-2 rounded-full shadow-lg transition-all z-10 ${
            inWishlist 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
          }`}
        >
          <svg className="w-5 h-5" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {product.image && product.image.trim() !== '' ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // If image fails to load, show emoji instead
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              const parent = target.parentElement
              if (parent) {
                const emojiDiv = document.createElement('div')
                emojiDiv.className = 'flex items-center justify-center h-full text-5xl'
                emojiDiv.textContent = getCategoryEmoji(product.category)
                parent.appendChild(emojiDiv)
              }
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-5xl">
            {getCategoryEmoji(product.category)}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2 h-10">
          {product.name}
        </h3>
        <p className="text-lg font-bold text-blue-600 mb-3">
          {product.price} ج.م
        </p>
        <button 
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          أضف للسلة
        </button>
      </div>
    </div>
  )
}

function getCategoryEmoji(category: string): string {
  const emojiMap: Record<string, string> = {
    'لابتوبات': '💻',
    'هواتف': '📱',
    'سماعات': '🎧',
    'شاشات': '🖥️',
    'كاميرات': '📷',
    'اكسسوارات': '⌚',
    'ألعاب': '🎮',
    'ساعات ذكية': '⌚',
  }
  return emojiMap[category] || '📦'
}
