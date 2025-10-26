'use client'

import Link from 'next/link'

interface CategoryCardProps {
  name: string
  icon: string
  gradient: string
}

export default function CategoryCard({ name, icon }: CategoryCardProps) {
  return (
    <Link href={`/category/${name}`}>
      <div className="flex-shrink-0 bg-white border border-gray-200 rounded-lg px-4 py-2.5 hover:border-blue-600 hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="text-sm font-semibold text-gray-700">{name}</span>
        </div>
      </div>
    </Link>
  )
}
