'use client'

import { useWishlist } from '@/contexts/WishlistContext'
import Link from 'next/link'

export default function WishlistButton() {
  const { wishlistCount } = useWishlist()

  return (
    <Link
      href="/wishlist"
      className="relative flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all group"
    >
      {/* Heart Icon */}
      <svg
        className="w-6 h-6 text-gray-700 group-hover:text-red-500 transition-colors"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>

      {/* Count Badge */}
      {wishlistCount > 0 && (
        <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
          {wishlistCount}
        </span>
      )}
    </Link>
  )
}
