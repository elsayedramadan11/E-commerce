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

interface User {
  id: number
  name: string
  email: string
  phone: string | null
  address: string | null
}

interface Order {
  id: number
  userId: number
  items: string
  total: number
  status: string
  adminMessage: string | null
  createdAt: string
  updatedAt: string
  user: User
}

export default function AdminOrdersPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [status, setStatus] = useState('')
  const [adminMessage, setAdminMessage] = useState('')
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (!user.isAdmin) {
      router.push('/')
      toast.error('غير مصرح - مسموح للمدراء فقط')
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

  const handleUpdateOrder = async () => {
    if (!selectedOrder) return

    setUpdating(true)
    toast.loading('جاري التحديث...', { id: 'update-order' })

    try {
      const response = await fetch(`/api/orders/${selectedOrder.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status,
          adminMessage
        })
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('تم تحديث الطلب بنجاح!', {
          id: 'update-order',
          icon: '✅',
          duration: 3000,
        })
        setSelectedOrder(null)
        setStatus('')
        setAdminMessage('')
        fetchOrders()
      } else {
        throw new Error(data.error || 'حدث خطأ')
      }
    } catch (error) {
      console.error('Error:', error)
      toast.error('حدث خطأ أثناء التحديث', {
        id: 'update-order',
        icon: '❌',
        duration: 3000,
      })
    } finally {
      setUpdating(false)
    }
  }

  const openOrderModal = (order: Order) => {
    setSelectedOrder(order)
    setStatus(order.status)
    setAdminMessage(order.adminMessage || '')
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
      <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${badge.color} inline-flex items-center gap-1`}>
        <span>{badge.icon}</span>
        <span>{badge.text}</span>
      </span>
    )
  }

  if (!user || !user.isAdmin) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-200"
            >
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-4xl font-black text-gray-800">إدارة الطلبات 📦</h1>
          </div>
          <div className="bg-blue-100 px-6 py-3 rounded-xl border-2 border-blue-300">
            <p className="text-blue-800 font-bold">
              إجمالي الطلبات: {orders.length}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600 font-bold">جاري تحميل الطلبات...</p>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
            <div className="text-8xl mb-6">📦</div>
            <h2 className="text-3xl font-black text-gray-800 mb-4">لا توجد طلبات بعد</h2>
            <p className="text-gray-600 text-lg">انتظر حتى يقوم العملاء بتقديم طلبات</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                  <tr>
                    <th className="px-6 py-4 text-right text-sm font-black">رقم الطلب</th>
                    <th className="px-6 py-4 text-right text-sm font-black">العميل</th>
                    <th className="px-6 py-4 text-right text-sm font-black">المنتجات</th>
                    <th className="px-6 py-4 text-right text-sm font-black">الإجمالي</th>
                    <th className="px-6 py-4 text-right text-sm font-black">الحالة</th>
                    <th className="px-6 py-4 text-right text-sm font-black">التاريخ</th>
                    <th className="px-6 py-4 text-right text-sm font-black">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => {
                    const items: OrderItem[] = JSON.parse(order.items)
                    return (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-black text-gray-800">#{order.id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-bold text-gray-800">{order.user.name}</p>
                            <p className="text-sm text-gray-500">{order.user.email}</p>
                            {order.user.phone && (
                              <p className="text-sm text-gray-500" dir="ltr">📱 {order.user.phone}</p>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-700 font-bold">{items.length} منتج</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-blue-600 font-black text-lg">{order.total.toFixed(2)} ج.م</p>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(order.status)}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-600 text-sm">
                            {new Date(order.createdAt).toLocaleDateString('ar-EG', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => openOrderModal(order)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all font-bold text-sm shadow-md"
                          >
                            الرد على الطلب
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedOrder(null)}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
                <h2 className="text-3xl font-black">الرد على الطلب #{selectedOrder.id}</h2>
              </div>

              <div className="p-6">
                {/* Customer Info */}
                <div className="mb-6 bg-gray-50 p-4 rounded-xl">
                  <h3 className="font-bold text-gray-800 mb-2">معلومات العميل:</h3>
                  <p className="text-gray-700"><span className="font-bold">الاسم:</span> {selectedOrder.user.name}</p>
                  <p className="text-gray-700"><span className="font-bold">البريد:</span> {selectedOrder.user.email}</p>
                  {selectedOrder.user.phone && (
                    <p className="text-gray-700" dir="ltr"><span className="font-bold">الهاتف:</span> {selectedOrder.user.phone}</p>
                  )}
                </div>

                {/* Order Items */}
                <div className="mb-6">
                  <h3 className="font-bold text-gray-800 mb-3">المنتجات:</h3>
                  <div className="space-y-2">
                    {JSON.parse(selectedOrder.items).map((item: OrderItem, index: number) => (
                      <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                        <div>
                          <p className="font-bold text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-500">{item.category}</p>
                        </div>
                        <p className="font-bold text-gray-700">
                          {item.quantity} × {item.price} ج.م
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-gray-200 flex justify-between items-center">
                    <span className="font-bold text-gray-800 text-lg">الإجمالي:</span>
                    <span className="font-black text-blue-600 text-2xl">{selectedOrder.total.toFixed(2)} ج.م</span>
                  </div>
                </div>

                {/* Status */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-bold mb-2">حالة الطلب:</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-bold"
                  >
                    <option value="pending">⏳ قيد الانتظار</option>
                    <option value="confirmed">✅ مؤكد - المنتج متوفر</option>
                    <option value="unavailable">❌ غير متوفر حالياً</option>
                    <option value="completed">🎉 مكتمل</option>
                    <option value="cancelled">🚫 ملغي</option>
                  </select>
                </div>

                {/* Admin Message */}
                <div className="mb-6">
                  <label className="block text-gray-700 font-bold mb-2">رسالة للعميل:</label>
                  <textarea
                    value={adminMessage}
                    onChange={(e) => setAdminMessage(e.target.value)}
                    placeholder="اكتب رسالة للعميل هنا..."
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleUpdateOrder}
                    disabled={updating}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg disabled:opacity-50"
                  >
                    {updating ? 'جاري الحفظ...' : 'حفظ التحديثات'}
                  </button>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-all"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
