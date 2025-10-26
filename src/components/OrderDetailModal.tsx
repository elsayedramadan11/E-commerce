'use client'

import { useState, useEffect } from 'react'

interface OrderItem {
  id: number
  productName: string
  quantity: number
  price: number
}

interface Order {
  id: number
  userId: number
  userName: string
  userEmail: string
  userPhone: string
  userAddress: string
  items: OrderItem[]
  total: number
  status: string
  createdAt: string
  adminMessage?: string
}

interface OrderDetailModalProps {
  orderId: number
  isOpen: boolean
  onClose: () => void
  onUpdate?: () => void
}

export default function OrderDetailModal({ orderId, isOpen, onClose, onUpdate }: OrderDetailModalProps) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const [adminMessage, setAdminMessage] = useState('')
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    if (isOpen && orderId) {
      fetchOrderDetails()
    }
  }, [isOpen, orderId])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/orders/${orderId}`)
      if (response.ok) {
        const data = await response.json()
        setOrder(data)
        setStatus(data.status)
        setAdminMessage(data.adminMessage || '')
      }
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async () => {
    if (!status) return

    try {
      setUpdating(true)
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminMessage })
      })

      if (response.ok) {
        alert('✅ تم تحديث الطلب بنجاح!')
        onUpdate?.()
        onClose()
      } else {
        alert('❌ حدث خطأ أثناء تحديث الطلب')
      }
    } catch (error) {
      console.error('Error updating order:', error)
      alert('❌ حدث خطأ أثناء تحديث الطلب')
    } finally {
      setUpdating(false)
    }
  }

  if (!isOpen) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'processing':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'shipped':
        return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'قيد الانتظار'
      case 'processing':
        return 'قيد المعالجة'
      case 'shipped':
        return 'تم الشحن'
      case 'delivered':
        return 'تم التوصيل'
      case 'cancelled':
        return 'ملغي'
      default:
        return status
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 font-bold">جاري تحميل تفاصيل الطلب...</p>
          </div>
        ) : order ? (
          <>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-black mb-2">📦 تفاصيل الطلب #{order.id}</h2>
                  <p className="text-blue-100">
                    {new Date(order.createdAt).toLocaleDateString('ar-EG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6" dir="rtl">
              {/* Customer Info */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span>👤</span> معلومات العميل
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">الاسم</p>
                    <p className="font-bold text-gray-800">{order.userName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">البريد الإلكتروني</p>
                    <p className="font-bold text-gray-800">{order.userEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">رقم الهاتف</p>
                    <p className="font-bold text-gray-800">{order.userPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">العنوان</p>
                    <p className="font-bold text-gray-800">{order.userAddress}</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span>🛍️</span> المنتجات
                </h3>
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border-2 border-gray-200 rounded-xl p-4 flex items-center justify-between hover:border-blue-300 transition-colors"
                    >
                      <div>
                        <p className="font-bold text-gray-800">{item.productName}</p>
                        <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                      </div>
                      <div className="text-left">
                        <p className="text-lg font-bold text-blue-600">{item.price} ج.م</p>
                        <p className="text-sm text-gray-600">
                          المجموع: {(item.price * item.quantity).toFixed(2)} ج.م
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-xl p-4 mt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-800">الإجمالي الكلي</span>
                    <span className="text-3xl font-black text-green-600">{order.total.toFixed(2)} ج.م</span>
                  </div>
                </div>
              </div>

              {/* Order Status & Admin Response */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span>📋</span> حالة الطلب والرد
                </h3>

                {/* Current Status Display */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">الحالة الحالية:</p>
                  <span className={`inline-block px-4 py-2 rounded-lg font-bold border-2 ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                {/* Status Update */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    تحديث حالة الطلب
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none font-bold"
                  >
                    <option value="pending">قيد الانتظار</option>
                    <option value="processing">قيد المعالجة</option>
                    <option value="shipped">تم الشحن</option>
                    <option value="delivered">تم التوصيل</option>
                    <option value="cancelled">ملغي</option>
                  </select>
                </div>

                {/* Admin Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    رسالة للعميل (اختياري)
                  </label>
                  <textarea
                    value={adminMessage}
                    onChange={(e) => setAdminMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none resize-none"
                    placeholder="اكتب رسالة للعميل حول حالة الطلب..."
                  />
                </div>

                {/* Previous Admin Message */}
                {order.adminMessage && (
                  <div className="mt-4 bg-white border-2 border-blue-300 rounded-xl p-4">
                    <p className="text-sm font-bold text-gray-700 mb-2">الرد السابق:</p>
                    <p className="text-gray-800">{order.adminMessage}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleUpdate}
                  disabled={updating}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {updating ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      جاري التحديث...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <span>✅</span> تحديث الطلب
                    </span>
                  )}
                </button>
                <button
                  onClick={onClose}
                  className="px-8 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 rounded-xl transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">❌</div>
            <p className="text-gray-600 font-bold text-lg">لم يتم العثور على الطلب</p>
          </div>
        )}
      </div>
    </div>
  )
}
