'use client'

import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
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

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart()
  const { user } = useAuth()
  const router = useRouter()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    if (cart.length === 0) return
    
    // Check if user is logged in
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً', {
        icon: '🔒',
        duration: 3000,
      })
      router.push('/login')
      return
    }

    setLoading(true)
    toast.loading('جاري معالجة طلبك...', { id: 'checkout' })
    
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart,
          total: totalPrice
        })
      })

      const data = await response.json()

      if (response.ok) {
        setOrderPlaced(true)
        setTimeout(() => {
          clearCart()
          setOrderPlaced(false)
          setLoading(false)
          toast.success('تم إرسال طلبك بنجاح! سيقوم المدير بالرد عليك قريباً 🎉', {
            id: 'checkout',
            duration: 4000,
            icon: '✅',
          })
          router.push('/orders')
        }, 2000)
      } else {
        throw new Error(data.error || 'حدث خطأ')
      }
    } catch (error) {
      console.error('Error:', error)
      toast.error('حدث خطأ أثناء إرسال الطلب', {
        id: 'checkout',
        icon: '❌',
        duration: 3000,
      })
      setLoading(false)
    }
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center" dir="rtl">
        <div className="bg-white rounded-3xl shadow-2xl p-16 text-center border-2 border-green-200 max-w-2xl">
          <div className="text-8xl mb-6 animate-bounce">🎉</div>
          <h1 className="text-5xl font-black text-gray-800 mb-4">تم الطلب بنجاح!</h1>
          <p className="text-2xl text-gray-600 mb-8 font-medium">
            شكراً لك، سيتم التواصل معك قريباً
          </p>
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-500 mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all border-2 border-indigo-200 hover:border-indigo-400"
            >
              <svg
                className="w-6 h-6 text-indigo-600"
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
            <h1 className="text-5xl font-black text-gray-800">
              🛒 سلة التسوق
            </h1>
          </div>
          <div className="text-2xl text-indigo-600 font-black bg-white px-6 py-3 rounded-2xl shadow-lg border-2 border-indigo-200">
            {totalItems} منتج
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-2xl p-16 text-center border-2 border-indigo-100">
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-4xl font-black text-gray-800 mb-4">
              السلة فارغة
            </h2>
            <p className="text-gray-600 mb-8 text-xl font-medium">
              ابدأ بإضافة منتجات إلى سلتك
            </p>
            <Link
              href="/"
              className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-xl font-black text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              تصفح المنتجات 🛍️
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-lg p-6 border-2 border-indigo-100 hover:shadow-xl transition-all"
                >
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <div className="w-32 h-32 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex items-center justify-center border-2 border-indigo-200 flex-shrink-0">
                      {item.image?.startsWith('/uploads/') ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-6xl">
                          {getCategoryEmoji(item.category)}
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-black text-gray-800 mb-2">
                        {item.name}
                      </h3>
                      <p className="text-gray-600 mb-4 font-medium">
                        {item.category}
                      </p>
                      <p className="text-3xl font-black text-indigo-600 mb-4">
                        {item.price} ج.م
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 bg-white rounded-lg font-black text-xl hover:bg-gray-200 transition-all shadow-md"
                          >
                            -
                          </button>
                          <span className="w-12 text-center font-black text-xl">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 bg-white rounded-lg font-black text-xl hover:bg-gray-200 transition-all shadow-md"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => {
                            removeFromCart(item.id)
                            toast.error(`تم إزالة ${item.name} من السلة`, {
                              duration: 2000,
                              icon: '🗑️',
                            })
                          }}
                          className="bg-red-500 text-white px-6 py-3 rounded-xl font-black hover:bg-red-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          حذف
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="text-left">
                      <p className="text-gray-600 font-medium mb-2">الإجمالي</p>
                      <p className="text-3xl font-black text-indigo-600">
                        {(item.price * item.quantity).toFixed(2)} ج.م
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-indigo-100 sticky top-8">
                <h2 className="text-3xl font-black text-gray-800 mb-6">
                  ملخص الطلب
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b-2 border-gray-100">
                  <div className="flex justify-between text-lg">
                    <span className="text-gray-600 font-medium">عدد المنتجات</span>
                    <span className="font-black">{totalItems}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="text-gray-600 font-medium">المجموع الفرعي</span>
                    <span className="font-black">{totalPrice.toFixed(2)} ج.م</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="text-gray-600 font-medium">الشحن</span>
                    <span className="font-black text-green-600">مجاني</span>
                  </div>
                </div>

                <div className="flex justify-between text-2xl mb-8">
                  <span className="font-black text-gray-800">الإجمالي</span>
                  <span className="font-black text-indigo-600">{totalPrice.toFixed(2)} ج.م</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-5 rounded-2xl font-black text-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-xl hover:shadow-2xl mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'جاري الإرسال...' : 'إتمام الطلب 🎉'}
                </button>

                <button
                  onClick={clearCart}
                  className="w-full bg-gray-200 text-gray-700 py-4 rounded-2xl font-black hover:bg-gray-300 transition-all"
                >
                  إفراغ السلة 🗑️
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
