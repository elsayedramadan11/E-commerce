export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-indigo-100 animate-pulse">
      {/* Image Skeleton */}
      <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300"></div>
      
      {/* Content Skeleton */}
      <div className="p-6 space-y-4">
        {/* Category */}
        <div className="h-6 bg-gray-200 rounded-full w-24"></div>
        
        {/* Title */}
        <div className="h-8 bg-gray-300 rounded-lg w-3/4"></div>
        
        {/* Price */}
        <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
        
        {/* Button */}
        <div className="h-12 bg-gray-300 rounded-xl w-full"></div>
      </div>
    </div>
  )
}

export function ProductsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}
