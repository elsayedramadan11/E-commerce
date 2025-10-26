'use client'

import { useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function SetupPage() {
  const [loading, setLoading] = useState(false)
  const [adminCreated, setAdminCreated] = useState(false)
  const [credentials, setCredentials] = useState<any>(null)

  const createAdmin = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/create-admin', {
        method: 'POST',
      })

      const data = await res.json()

      if (res.ok) {
        setAdminCreated(true)
        setCredentials(data.credentials || { email: data.admin?.email, password: 'admin123' })
        toast.success(data.message || 'تم إنشاء حساب المسؤول بنجاح! 🎉', {
          duration: 4000,
          icon: '✅',
        })
      } else {
        const errorMessage = data.details ? `${data.error}\n${data.details}` : data.error
        toast.error(errorMessage || 'حدث خطأ', {
          duration: 5000,
          icon: '❌',
        })
        console.error('Error details:', data)
      }
    } catch (error: any) {
      console.error('خطأ:', error)
      toast.error(`حدث خطأ أثناء إنشاء المسؤول: ${error.message}`, {
        duration: 5000,
        icon: '❌',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4" dir="rtl">
      <div className="max-w-2xl w-full">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
            🛒 TechnoSpot
          </h1>
          <p className="text-gray-600 text-xl font-medium">إعداد النظام - إنشاء حساب المسؤول</p>
        </div>

        {/* Setup Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-indigo-100">
          {!adminCreated ? (
            <div className="text-center">
              <div className="text-8xl mb-6">⚙️</div>
              <h2 className="text-4xl font-black text-gray-800 mb-4">مرحباً بك!</h2>
              <p className="text-gray-600 text-lg font-medium mb-8 leading-relaxed">
                لإكمال إعداد المتجر، يجب إنشاء حساب المسؤول أولاً.
                <br />
                سيتمكن المسؤول من إدارة المنتجات والطلبات والمستخدمين.
              </p>

              <button
                onClick={createAdmin}
                disabled={loading}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl flex items-center justify-center gap-4 mx-auto"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-white"></div>
                    <span>جاري الإنشاء...</span>
                  </>
                ) : (
                  <>
                    <span>إنشاء حساب المسؤول</span>
                    <span>✨</span>
                  </>
                )}
              </button>

              <div className="mt-8 pt-8 border-t-2 border-gray-100">
                <Link
                  href="/"
                  className="text-indigo-600 hover:text-indigo-700 font-bold transition-all text-lg"
                >
                  ← العودة للرئيسية
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="text-8xl mb-6 animate-bounce">🎉</div>
              <h2 className="text-4xl font-black text-gray-800 mb-6">تم الإنشاء بنجاح!</h2>
              
              {/* Credentials Card */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 mb-8 border-2 border-indigo-200">
                <p className="text-gray-700 font-bold text-lg mb-6">
                  🔐 بيانات تسجيل الدخول للمسؤول:
                </p>
                
                <div className="space-y-4 text-right">
                  <div className="bg-white rounded-xl p-4 border-2 border-indigo-100">
                    <p className="text-sm text-gray-600 font-bold mb-1">البريد الإلكتروني:</p>
                    <p className="text-xl font-black text-indigo-600 select-all">
                      {credentials?.email}
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-xl p-4 border-2 border-indigo-100">
                    <p className="text-sm text-gray-600 font-bold mb-1">كلمة المرور:</p>
                    <p className="text-xl font-black text-indigo-600 select-all">
                      {credentials?.password}
                    </p>
                  </div>
                </div>

                <div className="mt-6 bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
                  <p className="text-yellow-800 font-bold text-sm">
                    ⚠️ احفظ هذه البيانات في مكان آمن!
                    <br />
                    يُنصح بتغيير كلمة المرور بعد تسجيل الدخول.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4">
                <Link
                  href="/login"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-xl hover:shadow-2xl inline-block"
                >
                  تسجيل الدخول الآن 🚀
                </Link>
                
                <Link
                  href="/"
                  className="text-indigo-600 hover:text-indigo-700 font-bold transition-all text-lg"
                >
                  ← العودة للرئيسية
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-white/50 backdrop-blur-md rounded-2xl p-6 border-2 border-indigo-100">
          <h3 className="font-black text-gray-800 mb-3 text-lg">📝 ملاحظات هامة:</h3>
          <ul className="space-y-2 text-gray-600 font-medium text-right">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 font-black">•</span>
              <span>يمكن إنشاء حساب مسؤول واحد فقط للنظام</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 font-black">•</span>
              <span>المسؤول لديه صلاحيات كاملة لإدارة المتجر</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 font-black">•</span>
              <span>يمكن للمسؤول الوصول إلى لوحة التحكم والإحصائيات</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
