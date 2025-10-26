'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function UserButton() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <Link
        href="/login"
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-semibold flex items-center gap-2"
      >
        <span>تسجيل الدخول</span>
      </Link>
    )
  }

  return (
    <div className="relative group">
      <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-700">{user.name}</span>
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="p-3 border-b border-gray-100">
          <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
          <p className="text-xs text-gray-600">{user.email}</p>
        </div>
        
        <div className="p-2">
          <Link
            href="/account"
            className="block px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            حسابي
          </Link>
          
          <Link
            href="/orders"
            className="block px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            طلباتي
          </Link>
          
          {user.isAdmin && (
            <>
              <Link
                href="/admin/dashboard"
                className="block px-3 py-2 hover:bg-blue-50 rounded text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors border border-blue-200"
              >
                🏠 لوحة تحكم المدير
              </Link>
              
              <div className="border-t border-gray-200 my-2"></div>
              
              <Link
                href="/admin-orders"
                className="block px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                📦 إدارة الطلبات
              </Link>
              
              <Link
                href="/admin"
                className="block px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                🛍️ إدارة المنتجات
              </Link>
              
              <div className="border-t border-gray-200 my-2"></div>
              
              <Link
                href="/"
                className="block px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                👁️ عرض كعميل
              </Link>
            </>
          )}
          
          <button
            onClick={logout}
            className="w-full text-right px-3 py-2 hover:bg-red-50 rounded text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  )
}
