'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  category: string
}

interface Order {
  id: number
  items: string
  total: number
  status: string
  adminMessage: string | null
  createdAt: string
  updatedAt: string
}

export default function OrdersPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    fetchOrders()
  }, [user, router])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders')
      const data = await response.json()

      if (response.ok) {
        setOrders(data)
      } else {
        toast.error(data.error || 'خطأ في جلب الطلبات')
      }
    } catch (error) {
      console.error('Error:', error)
      toast.error('حدث خطأ أثناء جلب الطلبات')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { text: string; color: string; icon: string }> = {
      pending: { text: 'قيد الانتظار', color: 'bg-yellow-100 text-yellow-800 border-yellow-300', icon: '⏳' },
      confirmed: { text: 'مؤكد - متوفر', color: 'bg-green-100 text-green-800 border-green-300', icon: '✅' },
      unavailable: { text: 'غير متوفر', color: 'bg-red-100 text-red-800 border-red-300', icon: '❌' },
      completed: { text: 'مكتمل', color: 'bg-blue-100 text-blue-800 border-blue-300', icon: '🎉' },
      cancelled: { text: 'ملغي', color: 'bg-gray-100 text-gray-800 border-gray-300', icon: '🚫' }
    }

    const badge = statusMap[status] || statusMap.pending
    return (
      <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${badge.color} inline-flex items-center gap-2`}>
        <span>{badge.icon}</span>
        <span>{badge.text}</span>
      </span>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-200"
            >
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-4xl font-black text-gray-800">طلباتي 📦</h1>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600 font-bold">جاري تحميل طلباتك...</p>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
            <div className="text-8xl mb-6">📦</div>
            <h2 className="text-3xl font-black text-gray-800 mb-4">لا توجد طلبات بعد</h2>
            <p className="text-gray-600 text-lg mb-8">ابدأ التسوق الآن واطلب منتجاتك المفضلة!</p>
            <Link
              href="/"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg"
            >
              تصفح المنتجات 🛍️
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const items: OrderItem[] = JSON.parse(order.items)
              return (
                <div key={order.id} className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100">
                  {/* Order Header */}
                  <div className="flex justify-between items-start mb-6 pb-6 border-b-2 border-gray-100">
                    <div>
                      <h3 className="text-2xl font-black text-gray-800 mb-2">
                        طلب رقم #{order.id}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        {new Date(order.createdAt).toLocaleDateString('ar-EG', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="text-left">
                      {getStatusBadge(order.status)}
                      <p className="text-2xl font-black text-blue-600 mt-3">
                        {order.total.toFixed(2)} ج.م
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                      <span>📋</span>
                      <span>المنتجات ({items.length})</span>
                    </h4>
                    <div className="space-y-3">
                      {items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                          <div>
                            <p className="font-bold text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.category}</p>
                          </div>
                          <div className="text-left">
                            <p className="font-bold text-gray-700">
                              {item.quantity} × {item.price} ج.م
                            </p>
                            <p className="text-blue-600 font-black">
                              {(item.quantity * item.price).toFixed(2)} ج.م
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Admin Message */}
                  {order.adminMessage && (
                    <div className={`p-4 rounded-xl border-2 ${
                      order.status === 'confirmed' 
                        ? 'bg-green-50 border-green-300' 
                        : order.status === 'unavailable'
                        ? 'bg-red-50 border-red-300'
                        : 'bg-blue-50 border-blue-300'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">💬</div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-800 mb-1">رسالة من الإدارة:</p>
                          <p className="text-gray-700 leading-relaxed">{order.adminMessage}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
