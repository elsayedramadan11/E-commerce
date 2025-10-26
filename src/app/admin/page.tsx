'use client'

import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  isNew: boolean
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    category: 'لابتوبات',
    isNew: false,
  })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [fetchingProducts, setFetchingProducts] = useState(true)

  const categories = [
    'لابتوبات',
    'هواتف',
    'سماعات',
    'شاشات',
    'كاميرات',
    'اكسسوارات',
    'ألعاب',
    'ساعات ذكية',
  ]

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    // Set image preview when editing
    if (formData.image) {
      setImagePreview(formData.image)
    }
  }, [formData.image])

  const fetchProducts = async () => {
    setFetchingProducts(true)
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error('خطأ في جلب المنتجات:', error)
      toast.error('فشل تحميل المنتجات', {
        duration: 3000,
        icon: '❌',
      })
    } finally {
      setFetchingProducts(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('يجب اختيار ملف صورة', {
        duration: 3000,
        icon: '⚠️',
      })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('حجم الصورة يجب أن يكون أقل من 5 ميجابايت', {
        duration: 3000,
        icon: '⚠️',
      })
      return
    }

    setUploading(true)
    toast.loading('جاري رفع الصورة...', { id: 'upload-image' })

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (res.ok) {
        setFormData(prev => ({ ...prev, image: data.imageUrl }))
        setImagePreview(data.imageUrl)
        toast.success('تم رفع الصورة بنجاح!', {
          id: 'upload-image',
          duration: 3000,
          icon: '📸',
        })
      } else {
        toast.error(data.error || 'حدث خطأ أثناء رفع الصورة', {
          id: 'upload-image',
          duration: 3000,
          icon: '❌',
        })
      }
    } catch (error) {
      console.error('خطأ في رفع الصورة:', error)
      toast.error('حدث خطأ أثناء رفع الصورة', {
        id: 'upload-image',
        duration: 3000,
        icon: '❌',
      })
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        name: formData.name,
        price: parseFloat(formData.price),
        image: formData.image,
        category: formData.category,
        isNew: formData.isNew,
      }

      let res
      if (editingId) {
        res = await fetch(`/api/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      } else {
        res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }

      if (res.ok) {
        setFormData({
          name: '',
          price: '',
          image: '',
          category: 'لابتوبات',
          isNew: false,
        })
        setEditingId(null)
        setImagePreview('')
        fetchProducts()
        toast.success(editingId ? 'تم تعديل المنتج بنجاح ✅' : 'تم إضافة المنتج بنجاح ✅', {
          duration: 3000,
          icon: editingId ? '✏️' : '➕',
        })
      }
    } catch (error) {
      console.error('خطأ في حفظ المنتج:', error)
      toast.error('حدث خطأ أثناء حفظ المنتج', {
        duration: 3000,
        icon: '❌',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
      isNew: product.isNew,
    })
    setEditingId(product.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: number) => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return

    toast.loading('جاري حذف المنتج...', { id: 'delete-product' })

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        fetchProducts()
        toast.success('تم حذف المنتج بنجاح', {
          id: 'delete-product',
          duration: 3000,
          icon: '🗑️',
        })
      }
    } catch (error) {
      console.error('خطأ في حذف المنتج:', error)
      toast.error('حدث خطأ أثناء حذف المنتج', {
        id: 'delete-product',
        duration: 3000,
        icon: '❌',
      })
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <a
              href="/admin/dashboard"
              className="bg-white p-3 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-200"
            >
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </a>
            <h1 className="text-5xl font-black text-gray-800">
              إدارة المنتجات 🛍️
            </h1>
          </div>
        </div>
        
        <div className="flex justify-between items-center mb-10">
          <div></div>
          <a
            href="/"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-bold shadow-lg hover:shadow-xl text-lg"
          >
            العودة للمتجر 🏠
          </a>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-10 border-2 border-indigo-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-2xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h2 className="text-4xl font-black text-gray-800">
              {editingId ? 'تعديل المنتج ✏️' : 'إضافة منتج جديد ➕'}
            </h2>
          </div>
          {editingId && (
            <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl p-5 mb-8">
              <p className="text-blue-800 font-bold text-lg">
                🔄 أنت الآن في وضع التعديل
              </p>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-bold mb-3 flex items-center gap-2">
                  <span className="text-purple-600">📝</span>
                  اسم المنتج
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="مثال: MacBook Pro M3"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-3 flex items-center gap-2">
                  <span className="text-indigo-600">💰</span>
                  السعر (جنيه مصري)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="مثال: 7999"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-bold mb-3 flex items-center gap-2">
                  <span className="text-indigo-600">🖼️</span>
                  صورة المنتج
                </label>
                <div className="flex gap-4 items-start">
                  <div className="flex-1">
                    <label
                      htmlFor="image-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-indigo-300 rounded-xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all"
                    >
                      {uploading ? (
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
                          <p className="text-sm text-gray-600 font-bold">جاري رفع الصورة...</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <svg
                            className="w-10 h-10 text-indigo-500 mx-auto mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            />
                          </svg>
                          <p className="text-sm text-gray-600 mb-1 font-bold">
                            <span className="font-black text-indigo-600">اضغط لاختيار صورة</span>
                          </p>
                          <p className="text-xs text-gray-500 font-medium">
                            PNG, JPG, GIF (أقل من 5MB)
                          </p>
                        </div>
                      )}
                      <input
                        id="image-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploading}
                        className="hidden"
                      />
                    </label>
                  </div>
                  
                  {imagePreview && (
                    <div className="w-32 h-32 border-2 border-indigo-300 rounded-xl overflow-hidden bg-gray-50 shadow-lg">
                      <img
                        src={imagePreview}
                        alt="معاينة"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
                {imagePreview && (
                  <p className="text-sm text-green-600 mt-2 flex items-center gap-1 font-bold">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    تم رفع الصورة بنجاح
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-3 flex items-center gap-2">
                  <span className="text-indigo-600">📂</span>
                  الفئة
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white font-bold"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isNew"
                  checked={formData.isNew}
                  onChange={(e) =>
                    setFormData({ ...formData, isNew: e.target.checked })
                  }
                  className="w-6 h-6 text-indigo-600 focus:ring-2 focus:ring-indigo-500 rounded border-gray-300"
                />
                <label htmlFor="isNew" className="text-gray-700 font-bold flex items-center gap-2 cursor-pointer">
                  <span className="text-3xl">✨</span>
                  <span className="text-lg">منتج جديد</span>
                  <span className="text-sm text-gray-500">(سيظهر badge "جديد" على البطاقة)</span>
                </label>
              </div>
            </div>

            <div className="flex gap-4 pt-6 border-t-2 border-gray-100">
              <button
                type="submit"
                disabled={loading || uploading}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-5 rounded-2xl font-black text-lg hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>جاري الحفظ...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{editingId ? 'تحديث المنتج' : 'إضافة المنتج'}</span>
                  </>
                )}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null)
                    setFormData({
                      name: '',
                      price: '',
                      image: '',
                      category: 'لابتوبات',
                      isNew: false,
                    })
                    setImagePreview('')
                  }}
                  className="px-10 py-5 bg-gray-500 text-white rounded-2xl hover:bg-gray-600 transition-all font-black text-lg shadow-xl hover:shadow-2xl flex items-center gap-3"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  إلغاء
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-indigo-100">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8">
            <h2 className="text-4xl font-black text-white flex items-center gap-4">
              <span>📦</span>
              <span>قائمة المنتجات ({products.length})</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            {fetchingProducts ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-transparent border-t-indigo-600 rounded-full animate-spin"></div>
                  </div>
                  <p className="text-gray-600 font-bold text-lg">جاري تحميل المنتجات...</p>
                </div>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-indigo-50">
                  <tr>
                    <th className="px-6 py-5 text-right text-sm font-black text-gray-700 uppercase tracking-wider">
                      المنتج
                    </th>
                    <th className="px-6 py-5 text-right text-sm font-black text-gray-700 uppercase tracking-wider">
                      السعر
                    </th>
                    <th className="px-6 py-5 text-right text-sm font-black text-gray-700 uppercase tracking-wider">
                      الحالة
                    </th>
                    <th className="px-6 py-5 text-right text-sm font-black text-gray-700 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center border-2 border-indigo-200 shadow-md">
                          {product.image?.startsWith('/uploads/') ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-3xl">
                              {getCategoryEmoji(product.category)}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-black text-gray-800 text-lg">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500 font-medium">
                            {product.category}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-indigo-600 font-black text-xl">
                      {product.price} ج.م
                    </td>
                    <td className="px-6 py-4">
                      {product.isNew && (
                        <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                          🔥 جديد
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(product)}
                          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all text-sm font-bold shadow-md hover:shadow-lg flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all text-sm font-bold shadow-md hover:shadow-lg flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                  ))}
                </tbody>
              </table>
            )}
            {!fetchingProducts && products.length === 0 && (
              <div className="text-center py-12 text-gray-500 font-bold text-lg">
                لا توجد منتجات بعد 📦
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
