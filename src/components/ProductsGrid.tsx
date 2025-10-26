import ProductCard from './ProductCard'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  isNew: boolean
}

export default function ProductsGrid({ products, title }: { products: Product[], title?: string }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">لا توجد منتجات في هذه الفئة</p>
      </div>
    )
  }

  return (
    <div className="mb-16">
      {title && (
        <h2 className="text-4xl font-black text-gray-800 mb-8 border-r-4 border-indigo-600 pr-6 py-2">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
