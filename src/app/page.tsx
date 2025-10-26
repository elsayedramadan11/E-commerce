import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import AuthButtons from '@/components/AuthButtons'
import HeroSlider from '@/components/HeroSlider'

const categories = [
  { name: 'لابتوبات', icon: '💻', gradient: 'bg-gradient-to-br from-blue-500 to-blue-700' },
  { name: 'هواتف', icon: '📱', gradient: 'bg-gradient-to-br from-purple-500 to-purple-700' },
  { name: 'سماعات', icon: '🎧', gradient: 'bg-gradient-to-br from-pink-500 to-pink-700' },
  { name: 'شاشات', icon: '🖥️', gradient: 'bg-gradient-to-br from-indigo-500 to-indigo-700' },
  { name: 'كاميرات', icon: '📷', gradient: 'bg-gradient-to-br from-green-500 to-green-700' },
  { name: 'اكسسوارات', icon: '⌚', gradient: 'bg-gradient-to-br from-yellow-500 to-yellow-700' },
  { name: 'ألعاب', icon: '🎮', gradient: 'bg-gradient-to-br from-red-500 to-red-700' },
  { name: 'ساعات ذكية', icon: '⌚', gradient: 'bg-gradient-to-br from-teal-500 to-teal-700' },
]

async function getProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  })
  
  // Group products by category
  const grouped = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = []
    }
    acc[product.category].push(product)
    return acc
  }, {} as Record<string, typeof products>)
  
  return { products, grouped }
}

async function getSocialLinks() {
  let socialLinks = await prisma.socialLinks.findFirst()
  
  if (!socialLinks) {
    socialLinks = await prisma.socialLinks.create({
      data: {
        facebook: '',
        instagram: '',
        twitter: '',
        youtube: ''
      }
    })
  }
  
  return socialLinks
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

export default async function Home() {
  const { products, grouped } = await getProducts()
  const socialLinks = await getSocialLinks()

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navbar */}
      <Navbar />

      {/* Header Section */}
      <header className="bg-gradient-to-b from-slate-50 to-white border-b border-gray-200 py-16">
        <div className="container mx-auto px-4">
          {/* Title & Description */}
          <div className="text-center">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">أحدث المنتجات التقنية</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              اكتشف أفضل الأجهزة الإلكترونية والإكسسوارات التقنية بأسعار منافسة وجودة عالية
            </p>

            {/* Auth Buttons - Only show if not logged in */}
            <AuthButtons />
          </div>
        </div>
      </header>

      {/* Categories Grid */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {categories.map((category, index) => {
            const colors = [
              'hover:border-blue-400 hover:bg-blue-50/50',
              'hover:border-slate-400 hover:bg-slate-50/50',
              'hover:border-gray-400 hover:bg-gray-50/50',
              'hover:border-zinc-400 hover:bg-zinc-50/50',
            ];
            const color = colors[index % colors.length];
            
            return (
              <Link
                key={category.name}
                href={`/category/${encodeURIComponent(category.name)}`}
                className={`bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 group ${color}`}
              >
                <div className="text-center">
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-200">{category.icon}</div>
                  <h3 className="text-base font-bold text-gray-800">
                    {category.name}
                  </h3>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Hero Slider */}
        <HeroSlider />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              لماذا TechnoSpot؟ 💎
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              نقدم لك أفضل تجربة تسوق إلكتروني مع مميزات لا مثيل لها
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border-2 border-blue-200 hover:border-blue-400 group">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">منتجات أصلية 100%</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                جميع منتجاتنا أصلية ومعتمدة من الوكلاء الرسميين مع ضمان الجودة والأصالة
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border-2 border-green-200 hover:border-green-400 group">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">شحن سريع</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                توصيل سريع لجميع مناطق المملكة خلال 1-3 أيام عمل مع تغليف آمن واحترافي
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border-2 border-purple-200 hover:border-purple-400 group">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">دفع آمن</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                طرق دفع متعددة وآمنة مع حماية كاملة لبياناتك المالية والشخصية
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border-2 border-orange-200 hover:border-orange-400 group">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">دعم فني متميز</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                فريق دعم فني محترف ومتاح لمساعدتك في أي وقت للإجابة على استفساراتك
              </p>
            </div>
          </div>

          {/* Additional Trust Indicators */}
          <div className="mt-12 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="group cursor-pointer">
                <div className="text-4xl font-black text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                  +1000
                </div>
                <p className="text-gray-600 text-sm font-semibold">منتج متنوع</p>
              </div>
              <div className="group cursor-pointer">
                <div className="text-4xl font-black text-green-600 mb-2 group-hover:scale-110 transition-transform">
                  +5000
                </div>
                <p className="text-gray-600 text-sm font-semibold">عميل سعيد</p>
              </div>
              <div className="group cursor-pointer">
                <div className="text-4xl font-black text-purple-600 mb-2 group-hover:scale-110 transition-transform">
                  100%
                </div>
                <p className="text-gray-600 text-sm font-semibold">أصلية ومضمونة</p>
              </div>
              <div className="group cursor-pointer">
                <div className="text-4xl font-black text-orange-600 mb-2 group-hover:scale-110 transition-transform">
                  24/7
                </div>
                <p className="text-gray-600 text-sm font-semibold">خدمة العملاء</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-gray-800 mb-4">
            آراء عملائنا 💬
          </h2>
          <p className="text-gray-600 text-lg">
            تجارب حقيقية من عملائنا السعداء
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Review 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                أ
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">أحمد محمد</h3>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-3">
              منتجات ممتازة وجودة عالية! استلمت اللابتوب في وقت قياسي والتعامل كان احترافي جداً. أنصح الجميع بالتسوق من TechnoSpot
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>منذ أسبوعين</span>
            </div>
          </div>

          {/* Review 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                س
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">سارة أحمد</h3>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-3">
              خدمة عملاء رائعة! اشتريت هاتف وسماعات، المنتجات أصلية 100% والأسعار منافسة جداً. تجربة تسوق ممتعة وسهلة
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>منذ شهر</span>
            </div>
          </div>

          {/* Review 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                م
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">محمد علي</h3>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-3">
              أفضل متجر إلكتروني! الشحن سريع والتغليف ممتاز. اشتريت شاشة جيمنج والجودة خيالية. بالتأكيد هرجع أشتري تاني
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>منذ 3 أيام</span>
            </div>
          </div>

          {/* Review 4 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                ف
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">فاطمة حسن</h3>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-3">
              تجربة رائعة من البداية للنهاية! الموقع سهل والدفع آمن. حصلت على كاميرا احترافية بسعر ممتاز. شكراً TechnoSpot
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>منذ أسبوع</span>
            </div>
          </div>

          {/* Review 5 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                ع
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">عبدالله خالد</h3>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-3">
              منتجات أصلية وضمان حقيقي! اشتريت ساعة ذكية وسماعات، الاتنين جودتهم خرافية. خدمة ما بعد البيع ممتازة جداً
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>منذ 5 أيام</span>
            </div>
          </div>

          {/* Review 6 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                ن
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">نورة سعيد</h3>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-3">
              موقع موثوق ومضمون 100%! أسعار تنافسية وعروض مميزة. اشتريت إكسسوارات للجوال وكلها أصلية. تجربة تسوق مريحة وآمنة
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>منذ أسبوع</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* من نحن */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-2 rounded-lg">
                  <span className="text-2xl">🛒</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">TechnoSpot</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                متجرك الإلكتروني المتكامل لأحدث المنتجات التقنية. نوفر لك أفضل الأجهزة الإلكترونية بأسعار منافسة وجودة عالية.
              </p>
            </div>

            {/* روابط سريعة */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 inline-block">
                روابط سريعة
              </h3>
              <ul className="space-y-2.5 mt-4">
                <li>
                  <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-sm group">
                    <span className="text-blue-600 group-hover:translate-x-1 transition-transform">◀</span>
                    الرئيسية
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-sm group">
                    <span className="text-blue-600 group-hover:translate-x-1 transition-transform">◀</span>
                    سلة التسوق
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-sm group">
                    <span className="text-blue-600 group-hover:translate-x-1 transition-transform">◀</span>
                    المفضلة
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-sm group">
                    <span className="text-blue-600 group-hover:translate-x-1 transition-transform">◀</span>
                    تسجيل الدخول
                  </Link>
                </li>
              </ul>
            </div>

            {/* تواصل معنا */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 inline-block">
                تواصل معنا
              </h3>
              <ul className="space-y-3 mt-4">
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">البريد الإلكتروني</p>
                    <a href="mailto:info@technospot.com" className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-medium">
                      info@technospot.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">الهاتف</p>
                    <a href="tel:01010526310" className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-medium" dir="ltr">
                      01010526310
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">العنوان</p>
                    <p className="text-sm text-gray-700 font-medium">القاهرة، مصر</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* تابعنا */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 inline-block">
                تابعنا
              </h3>
              <div className="grid grid-cols-2 gap-3 mt-4 mb-4">
                {socialLinks.facebook && (
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 p-3 rounded-lg flex items-center justify-center gap-2 text-white transition-all shadow-sm hover:shadow-md group">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span className="text-sm font-semibold">Facebook</span>
                  </a>
                )}
                {socialLinks.instagram && (
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 p-3 rounded-lg flex items-center justify-center gap-2 text-white transition-all shadow-sm hover:shadow-md group">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <span className="text-sm font-semibold">Instagram</span>
                  </a>
                )}
                {socialLinks.twitter && (
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 p-3 rounded-lg flex items-center justify-center gap-2 text-white transition-all shadow-sm hover:shadow-md group">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                    <span className="text-sm font-semibold">Twitter</span>
                  </a>
                )}
                {socialLinks.youtube && (
                  <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 p-3 rounded-lg flex items-center justify-center gap-2 text-white transition-all shadow-sm hover:shadow-md group">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    <span className="text-sm font-semibold">YouTube</span>
                  </a>
                )}
              </div>
              {(socialLinks.facebook || socialLinks.instagram || socialLinks.twitter || socialLinks.youtube) && (
                <p className="text-gray-600 text-xs leading-relaxed">
                  تابعنا للحصول على آخر العروض والمنتجات الجديدة
                </p>
              )}
              {!socialLinks.facebook && !socialLinks.instagram && !socialLinks.twitter && !socialLinks.youtube && (
                <p className="text-gray-500 text-sm italic">
                  لا توجد روابط تواصل اجتماعي متاحة حالياً
                </p>
              )}
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 pt-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                © 2024 <span className="text-gray-800 font-bold">TechnoSpot</span> - جميع الحقوق محفوظة
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
