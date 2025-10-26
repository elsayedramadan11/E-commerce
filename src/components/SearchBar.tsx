'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  isNew: boolean
}

function getCategoryEmoji(category: string): string {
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

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Search products
  useEffect(() => {
    const searchProducts = async () => {
      if (query.trim().length < 2) {
        setResults([])
        setIsOpen(false)
        return
      }

      setLoading(true)
      try {
        const res = await fetch('/api/products')
        const products: Product[] = await res.json()
        
        const filtered = products.filter(product =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase())
        )
        
        setResults(filtered)
        setIsOpen(true)
      } catch (error) {
        console.error('خطأ في البحث:', error)
      } finally {
        setLoading(false)
      }
    }

    const timeoutId = setTimeout(searchProducts, 300)
    return () => clearTimeout(timeoutId)
  }, [query])

  const handleClearSearch = () => {
    setQuery('')
    setResults([])
    setIsOpen(false)
  }

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن منتج، فئة، أو كلمة..."
          className="w-full px-6 py-4 pr-14 text-lg rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm hover:shadow-md transition-all bg-white"
        />
        
        {/* Search Icon */}
        <div className="absolute left-5 top-1/2 -translate-y-1/2">
          {loading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          ) : (
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </div>

        {/* Clear Button */}
        {query && (
          <button
            onClick={handleClearSearch}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full p-1.5 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg max-h-96 overflow-y-auto z-50 border border-gray-200">
          {results.length > 0 ? (
            <>
              <div className="p-4 border-b-2 border-gray-100">
                <p className="text-sm font-bold text-gray-600">
                  {results.length} نتيجة بحث
                </p>
              </div>
              <div className="divide-y divide-gray-100">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`#product-${product.id}`}
                    onClick={handleClearSearch}
                    className="flex items-center gap-4 p-4 hover:bg-indigo-50 transition-all"
                  >
                    {/* Product Image */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center border-2 border-indigo-200 flex-shrink-0">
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

                    {/* Product Info */}
                    <div className="flex-1">
                      <h4 className="font-black text-gray-800 mb-1">
                        {product.name}
                      </h4>
                      <p className="text-sm text-gray-600 font-medium">
                        {product.category}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="text-left">
                      <p className="text-xl font-black text-blue-600">
                        {product.price} ج.م
                      </p>
                      {product.isNew && (
                        <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full font-bold">
                          جديد
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-600 font-bold">
                لا توجد نتائج لـ "{query}"
              </p>
              <p className="text-sm text-gray-500 mt-2">
                جرب البحث بكلمات أخرى
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
