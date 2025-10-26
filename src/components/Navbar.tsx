'use client'

import Link from 'next/link'
import SearchBar from './SearchBar'
import NotificationBell from './NotificationBell'
import WishlistButton from './WishlistButton'
import CartButton from './CartButton'
import UserButton from './UserButton'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-xl shadow-md group-hover:shadow-lg transition-all">
              <span className="text-3xl">🛒</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">TechnoSpot</h1>
              <p className="text-xs text-gray-500">متجر التقنية الأول</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <SearchBar />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <NotificationBell />
            <WishlistButton />
            <CartButton />
            <UserButton />
          </div>
        </div>
      </div>
    </nav>
  )
}
