'use client'

import { useWishlist } from '@/contexts/WishlistContext'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'
import toast from 'react-hot-toast'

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

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist, wishlistCount } = useWishlist()
  const { addToCart } = useCart()

  const handleAddToCart = (product: any) => {
    addToCart(product)
    toast.success(`تمت إضافة ${product.name} إلى السلة`, {
      icon: '🛒',
      duration: 2000,
    })
  }

  const handleRemove = (product: any) => {
    removeFromWishlist(product.id)
    toast.success(`تمت إزالة ${product.name} من المفضلة`, {
      icon: '💔',
      duration: 2000,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-200 hover:border-blue-400"
            >
              <svg
                className="w-6 h-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </Link>
            <h1 className="text-4xl font-black text-gray-800">
              ❤️ قائمة المفضلات
            </h1>
          </div>
          <div className="text-2xl text-red-500 font-black bg-white px-6 py-3 rounded-xl shadow-md border border-gray-200">
            {wishlistCount} منتج
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center border border-gray-200">
            <div className="text-8xl mb-6">💔</div>
            <h2 className="text-3xl font-black text-gray-800 mb-4">
              قائمة المفضلات فارغة
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              ابدأ بإضافة منتجات إلى قائمة المفضلات الخاصة بك
            </p>
            <Link
              href="/"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              تصفح المنتجات 🛍️
            </Link>
          </div>
        ) : (
          <>
            {/* Clear All Button */}
            <div className="mb-6 flex justify-end">
              <button
                onClick={() => {
                  clearWishlist()
                  toast.success('تم مسح قائمة المفضلات', {
                    icon: '🗑️',
                  })
                }}
                className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition-all shadow-md hover:shadow-lg"
              >
                مسح الكل 🗑️
              </button>
            </div>

            {/* Wishlist Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlist.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-200 overflow-hidden group"
                >
                  {/* Product Image */}
                  <div className="relative h-56 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    {product.image?.startsWith('/uploads/') ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-7xl">
                        {getCategoryEmoji(product.category)}
                      </div>
                    )}
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(product)}
                      className="absolute top-3 right-3 bg-white/90 hover:bg-red-500 text-red-500 hover:text-white rounded-full p-2 shadow-lg transition-all"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
                      </svg>
                    </button>

                    {product.isNew && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        جديد
                      </span>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{product.category}</p>
                    <p className="text-2xl font-black text-blue-600 mb-4">
                                          <p className="text-blue-600 font-bold text-lg mb-3">
                      {product.price} ج.م
                    </p>
                    </p>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                    >
                      إضافة للسلة 🛒
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
