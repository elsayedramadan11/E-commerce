'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface Stats {
  overview: {
    totalProducts: number
    totalOrders: number
    totalUsers: number
    totalRevenue: number
    newProducts: number
  }
  productsByCategory: Record<string, number>
  ordersByStatus: Record<string, number>
  recentOrders: any[]
  topProducts: any[]
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/stats')
      const data = await res.json()
      
      if (res.ok) {
        setStats(data)
      } else {
        toast.error('فشل تحميل الإحصائيات', {
          duration: 3000,
          icon: '❌',
        })
      }
    } catch (error) {
      console.error('خطأ في جلب الإحصائيات:', error)
      toast.error('حدث خطأ أثناء تحميل الإحصائيات', {
        duration: 3000,
        icon: '❌',
      })
    } finally {
      setLoading(false)
    }
  }

  const getCategoryEmoji = (category: string): string => {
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

  const getStatusColor = (status: string): string => {
    const colorMap: Record<string, string> = {
      'pending': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'processing': 'bg-blue-100 text-blue-800 border-blue-300',
      'completed': 'bg-green-100 text-green-800 border-green-300',
      'cancelled': 'bg-red-100 text-red-800 border-red-300',
    }
    return colorMap[status] || 'bg-gray-100 text-gray-800 border-gray-300'
  }

  const getStatusText = (status: string): string => {
    const textMap: Record<string, string> = {
      'pending': 'قيد الانتظار',
      'processing': 'قيد المعالجة',
      'completed': 'مكتمل',
      'cancelled': 'ملغي',
    }
    return textMap[status] || status
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-8 border-indigo-200 rounded-full"></div>
            <div className="absolute inset-0 border-8 border-transparent border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">جاري تحميل لوحة التحكم...</h2>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-black text-gray-800 mb-4">⚠️ فشل تحميل البيانات</h2>
          <button
            onClick={fetchStats}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black tracking-tight">📊 لوحة التحكم</h1>
              <p className="text-indigo-100 mt-2 text-lg font-medium">إحصائيات المبيعات والمنتجات</p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/admin"
                className="bg-white/20 backdrop-blur-md hover:bg-white/30 px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl border border-white/30"
              >
                📦 إدارة المنتجات
              </Link>
              <Link
                href="/"
                className="bg-white/20 backdrop-blur-md hover:bg-white/30 px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl border border-white/30"
              >
                🏠 الرئيسية
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {/* Total Products */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl p-6 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-5xl">📦</div>
              <div className="text-right">
                <p className="text-blue-100 text-sm font-bold mb-1">إجمالي المنتجات</p>
                <p className="text-5xl font-black">{stats.overview.totalProducts}</p>
              </div>
            </div>
            <div className="text-blue-100 text-sm font-medium">
              {stats.overview.newProducts} منتج جديد هذا الأسبوع
            </div>
          </div>

          {/* Total Orders */}
          <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-3xl p-6 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-5xl">🛒</div>
              <div className="text-right">
                <p className="text-green-100 text-sm font-bold mb-1">إجمالي الطلبات</p>
                <p className="text-5xl font-black">{stats.overview.totalOrders}</p>
              </div>
            </div>
            <div className="text-green-100 text-sm font-medium">
              جميع الطلبات
            </div>
          </div>

          {/* Total Users */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-3xl p-6 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-5xl">👥</div>
              <div className="text-right">
                <p className="text-purple-100 text-sm font-bold mb-1">إجمالي المستخدمين</p>
                <p className="text-5xl font-black">{stats.overview.totalUsers}</p>
              </div>
            </div>
            <div className="text-purple-100 text-sm font-medium">
              مستخدم مسجل
            </div>
          </div>

          {/* Total Revenue */}
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-3xl p-6 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-5xl">💰</div>
              <div className="text-right">
                <p className="text-yellow-100 text-sm font-bold mb-1">إجمالي المبيعات</p>
                <p className="text-4xl font-black">{stats.overview.totalRevenue.toFixed(0)}</p>
              </div>
            </div>
            <div className="text-yellow-100 text-sm font-medium">
              ريال سعودي
            </div>
          </div>

          {/* Average Order */}
          <div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-3xl p-6 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-5xl">📈</div>
              <div className="text-right">
                <p className="text-pink-100 text-sm font-bold mb-1">متوسط الطلب</p>
                <p className="text-4xl font-black">
                  {stats.overview.totalOrders > 0 
                    ? (stats.overview.totalRevenue / stats.overview.totalOrders).toFixed(0)
                    : 0}
                </p>
              </div>
            </div>
            <div className="text-pink-100 text-sm font-medium">
              ريال سعودي
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Products by Category */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-indigo-100">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
              <h2 className="text-3xl font-black text-white flex items-center gap-3">
                <span>📊</span>
                <span>المنتجات حسب الفئة</span>
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {Object.entries(stats.productsByCategory).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-indigo-50 rounded-xl border-2 border-indigo-100">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{getCategoryEmoji(category)}</div>
                    <span className="font-black text-gray-800 text-lg">{category}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-600 text-white px-4 py-2 rounded-full font-black text-lg">
                      {count}
                    </div>
                    <div className="w-32 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 h-3 rounded-full transition-all"
                        style={{ width: `${(count / stats.overview.totalProducts) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Orders by Status */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-indigo-100">
            <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6">
              <h2 className="text-3xl font-black text-white flex items-center gap-3">
                <span>📋</span>
                <span>الطلبات حسب الحالة</span>
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {Object.keys(stats.ordersByStatus).length > 0 ? (
                Object.entries(stats.ordersByStatus).map(([status, count]) => (
                  <div key={status} className={`flex items-center justify-between p-4 rounded-xl border-2 ${getStatusColor(status)}`}>
                    <span className="font-black text-lg">{getStatusText(status)}</span>
                    <div className="flex items-center gap-4">
                      <div className="bg-white/50 px-4 py-2 rounded-full font-black text-lg">
                        {count}
                      </div>
                      <div className="w-32 bg-white/30 rounded-full h-3">
                        <div
                          className="bg-current h-3 rounded-full transition-all"
                          style={{ width: `${(count / stats.overview.totalOrders) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-500 font-bold">
                  لا توجد طلبات بعد 📦
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Top Products */}
        {stats.topProducts.length > 0 && (
          <div className="mt-8 bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-indigo-100">
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-6">
              <h2 className="text-3xl font-black text-white flex items-center gap-3">
                <span>🏆</span>
                <span>المنتجات الأكثر مبيعاً</span>
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {stats.topProducts.map(({ product, quantity }: any, index: number) => (
                  product && (
                    <div key={product.id} className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-2xl p-6 border-2 border-indigo-100 hover:shadow-xl transition-all relative overflow-hidden">
                      {/* Rank Badge */}
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-lg shadow-lg">
                        {index + 1}
                      </div>
                      
                      <div className="w-full h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl mb-4 flex items-center justify-center text-5xl">
                        {product.image?.startsWith('/uploads/') ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-xl" />
                        ) : (
                          getCategoryEmoji(product.category)
                        )}
                      </div>
                      
                      <h3 className="font-black text-gray-800 mb-2 text-lg">{product.name}</h3>
                      <p className="text-indigo-600 font-bold text-xl mb-2">{product.price} ج.م</p>
                      <div className="bg-green-100 border-2 border-green-300 text-green-800 px-3 py-2 rounded-lg font-bold text-center">
                        🔥 {quantity} مبيعات
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recent Orders */}
        {stats.recentOrders.length > 0 && (
          <div className="mt-8 bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-indigo-100">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
              <h2 className="text-3xl font-black text-white flex items-center gap-3">
                <span>🕒</span>
                <span>آخر الطلبات</span>
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-indigo-50">
                  <tr>
                    <th className="px-6 py-4 text-right text-sm font-black text-gray-700 uppercase">رقم الطلب</th>
                    <th className="px-6 py-4 text-right text-sm font-black text-gray-700 uppercase">المبلغ</th>
                    <th className="px-6 py-4 text-right text-sm font-black text-gray-700 uppercase">الحالة</th>
                    <th className="px-6 py-4 text-right text-sm font-black text-gray-700 uppercase">التاريخ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {stats.recentOrders.map((order: any) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-black text-gray-800">#{order.id}</td>
                      <td className="px-6 py-4 text-indigo-600 font-black text-lg">{order.total} ج.م</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getStatusColor(order.status)}`}>
                          {getStatusText(order.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 font-medium">
                        {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
