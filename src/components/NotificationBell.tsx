'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useNotifications } from '@/contexts/NotificationContext'
import { useAuth } from '@/contexts/AuthContext'
import OrderDetailModal from './OrderDetailModal'

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null)
  const [showModal, setShowModal] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { notifications, unreadCount, markAsRead, markAllAsRead, refreshNotifications } = useNotifications()
  const { user } = useAuth()

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!user) return null

  const handleNotificationClick = async (notificationId: number, orderId: number) => {
    await markAsRead(notificationId)
    setIsOpen(false)
    
    // If admin, open modal. If user, navigate to orders page
    if (user.isAdmin) {
      setSelectedOrderId(orderId)
      setShowModal(true)
    }
  }

  const handleModalClose = () => {
    setShowModal(false)
    setSelectedOrderId(null)
    refreshNotifications()
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order_created':
        return '🛒'
      case 'admin_response':
        return '💬'
      case 'order_updated':
        return '📦'
      default:
        return '🔔'
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'order_created':
        return 'bg-blue-50 border-blue-200'
      case 'admin_response':
        return 'bg-green-50 border-green-200'
      case 'order_updated':
        return 'bg-yellow-50 border-yellow-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'الآن'
    if (minutes < 60) return `منذ ${minutes} دقيقة`
    if (hours < 24) return `منذ ${hours} ساعة`
    if (days < 7) return `منذ ${days} يوم`
    return date.toLocaleDateString('ar-EG')
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition-all duration-200 group"
      >
        <svg
          className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-3 w-96 bg-white rounded-2xl shadow-2xl border-2 border-gray-100 z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔔</span>
              <h3 className="text-lg font-bold text-white">الإشعارات</h3>
              {unreadCount > 0 && (
                <span className="bg-white text-blue-600 text-xs font-bold px-2 py-1 rounded-full">
                  {unreadCount} جديد
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-white text-sm hover:underline font-medium"
              >
                تعليم الكل كمقروء
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-6xl mb-4">🔕</div>
                <p className="text-gray-500 font-medium">لا توجد إشعارات</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {notifications.map((notification) => {
                  // If admin, make it clickable to open modal, otherwise link to orders page
                  if (user.isAdmin) {
                    return (
                      <button
                        key={notification.id}
                        onClick={() => handleNotificationClick(notification.id, notification.orderId)}
                        className={`w-full text-right p-4 hover:bg-gray-50 transition-colors ${
                          !notification.isRead ? 'bg-blue-50/50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2.5 rounded-xl ${getNotificationColor(notification.type)} flex-shrink-0`}>
                            <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm leading-relaxed ${!notification.isRead ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-gray-500">{formatDate(notification.createdAt)}</span>
                              {!notification.isRead && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>
                    )
                  } else {
                    return (
                      <Link
                        key={notification.id}
                        href="/orders"
                        onClick={() => handleNotificationClick(notification.id, notification.orderId)}
                        className={`block p-4 hover:bg-gray-50 transition-colors ${
                          !notification.isRead ? 'bg-blue-50/50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2.5 rounded-xl ${getNotificationColor(notification.type)} flex-shrink-0`}>
                            <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm leading-relaxed ${!notification.isRead ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-gray-500">{formatDate(notification.createdAt)}</span>
                              {!notification.isRead && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>
                    )
                  }
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <Link
              href={user.isAdmin ? "/admin-orders" : "/orders"}
              onClick={() => setIsOpen(false)}
              className="block p-4 text-center bg-gray-50 hover:bg-gray-100 transition-colors border-t border-gray-200"
            >
              <span className="text-blue-600 font-medium text-sm">عرض جميع الطلبات</span>
            </Link>
          )}
        </div>
      )}

      {/* Order Detail Modal (Admin Only) */}
      {user.isAdmin && selectedOrderId && (
        <OrderDetailModal
          orderId={selectedOrderId}
          isOpen={showModal}
          onClose={handleModalClose}
          onUpdate={handleModalClose}
        />
      )}
    </div>
  )
}
