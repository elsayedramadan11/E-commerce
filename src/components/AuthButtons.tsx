'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function AuthButtons() {
  const { user } = useAuth()

  // If user is logged in, don't show buttons
  if (user) {
    return null
  }

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      <Link
        href="/login"
        className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg text-lg font-semibold"
      >
        تسجيل الدخول
      </Link>
      <Link
        href="/register"
        className="px-8 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:bg-gray-50 transition-colors shadow-md text-lg font-semibold"
      >
        إنشاء حساب جديد
      </Link>
    </div>
  )
}
