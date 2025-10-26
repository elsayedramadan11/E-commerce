import { prisma } from '@/lib/prisma'
import ProductsGrid from '@/components/ProductsGrid'
import Link from 'next/link'

interface CategoryPageProps {
  params: Promise<{
    name: string
  }>
}

async function getProductsByCategory(categoryName: string) {
  try {
    const decodedCategory = decodeURIComponent(categoryName)
    const products = await prisma.product.findMany({
      where: {
        category: decodedCategory,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
    return products
  } catch (error) {
    console.error('خطأ في جلب المنتجات:', error)
    return []
  }
}

async function getAllCategories() {
  try {
    const products = await prisma.product.findMany({
      select: {
        category: true,
      },
      distinct: ['category'],
    })
    return products.map(p => p.category)
  } catch (error) {
    console.error('خطأ في جلب الفئات:', error)
    return []
  }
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

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params
  const categoryName = decodeURIComponent(resolvedParams.name)
  const products = await getProductsByCategory(categoryName)
  const allCategories = await getAllCategories()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all border-2 border-indigo-200 hover:border-indigo-400"
            >
              <svg
                className="w-6 h-6 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </Link>
            <h1 className="text-5xl font-black text-gray-800">
              {getCategoryEmoji(categoryName)} {categoryName}
            </h1>
          </div>
          <div className="text-2xl text-indigo-600 font-black bg-white px-6 py-3 rounded-2xl shadow-lg border-2 border-indigo-200">
            {products.length} منتج
          </div>
        </div>

        {/* Categories Filter */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-10 border-2 border-indigo-100">
          <h2 className="text-2xl font-black mb-6 text-gray-800">الفئات الأخرى</h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-black shadow-lg hover:shadow-xl"
            >
              🏠 الكل
            </Link>
            {allCategories.map((cat) => (
              <Link
                key={cat}
                href={`/category/${encodeURIComponent(cat)}`}
                className={`px-6 py-3 rounded-xl font-black transition-all shadow-md hover:shadow-lg ${
                  cat === categoryName
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {getCategoryEmoji(cat)} {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <ProductsGrid products={products} />
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center border-2 border-indigo-100">
            <div className="text-8xl mb-6">📭</div>
            <h2 className="text-4xl font-black text-gray-800 mb-4">
              لا توجد منتجات في هذه الفئة
            </h2>
            <p className="text-gray-600 mb-8 text-xl font-medium">
              جرب فئة أخرى أو عد للصفحة الرئيسية
            </p>
            <Link
              href="/"
              className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-xl font-black text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              العودة للرئيسية 🏠
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
