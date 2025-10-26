export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 border-8 border-indigo-200 rounded-full"></div>
          <div className="absolute inset-0 border-8 border-transparent border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
        <h2 className="text-2xl font-black text-gray-800 mb-2">جاري التحميل...</h2>
        <p className="text-gray-600 font-medium">الرجاء الانتظار 🚀</p>
      </div>
    </div>
  )
}
