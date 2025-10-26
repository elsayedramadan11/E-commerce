'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const slides = [
  {
    id: 1,
    title: 'أحدث أجهزة اللابتوب',
    subtitle: 'احصل على أفضل الأسعار لأجهزة اللابتوب من أشهر العلامات التجارية',
    cta: 'تسوق الآن',
    link: '/category/لابتوبات',
    gradient: 'from-blue-600 to-blue-700',
    icon: '💻',
  },
  {
    id: 2,
    title: 'أحدث الهواتف الذكية',
    subtitle: 'اكتشف أحدث موديلات الهواتف الذكية بأفضل المواصفات',
    cta: 'استكشف الآن',
    link: '/category/هواتف',
    gradient: 'from-gray-700 to-gray-800',
    icon: '📱',
  },
  {
    id: 3,
    title: 'سماعات بجودة عالية',
    subtitle: 'استمتع بتجربة صوتية لا مثيل لها مع أفضل السماعات',
    cta: 'اكتشف المزيد',
    link: '/category/سماعات',
    gradient: 'from-blue-500 to-blue-600',
    icon: '🎧',
  },
  {
    id: 4,
    title: 'شاشات عالية الدقة',
    subtitle: 'شاشات بأحدث التقنيات للألعاب والعمل والترفيه',
    cta: 'تصفح الشاشات',
    link: '/category/شاشات',
    gradient: 'from-gray-600 to-gray-700',
    icon: '🖥️',
  },
  {
    id: 5,
    title: 'كاميرات احترافية',
    subtitle: 'التقط أجمل اللحظات بكاميرات عالية الجودة',
    cta: 'اختر كاميرتك',
    link: '/category/كاميرات',
    gradient: 'from-blue-700 to-blue-800',
    icon: '📷',
  },
  {
    id: 6,
    title: 'اكسسوارات متنوعة',
    subtitle: 'كل ما تحتاجه من إكسسوارات تقنية في مكان واحد',
    cta: 'تسوق الإكسسوارات',
    link: '/category/اكسسوارات',
    gradient: 'from-gray-700 to-gray-900',
    icon: '⌚',
  },
  {
    id: 7,
    title: 'ألعاب وترفيه',
    subtitle: 'أحدث الأجهزة والملحقات لتجربة ألعاب مميزة',
    cta: 'عالم الألعاب',
    link: '/category/ألعاب',
    gradient: 'from-blue-600 to-indigo-700',
    icon: '🎮',
  },
  {
    id: 8,
    title: 'ساعات ذكية',
    subtitle: 'تابع صحتك ولياقتك مع أحدث الساعات الذكية',
    cta: 'اختر ساعتك',
    link: '/category/ساعات ذكية',
    gradient: 'from-gray-600 to-blue-700',
    icon: '⌚',
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-xl">
      <div className="relative h-[350px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide
                ? 'opacity-100 translate-x-0'
                : index < currentSlide
                ? 'opacity-0 -translate-x-full'
                : 'opacity-0 translate-x-full'
            }`}
          >
            <div className={`h-full bg-gradient-to-r ${slide.gradient} flex items-center`}>
              <div className="container mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Text Content */}
                  <div className="text-white space-y-4">
                    <h2 className="text-3xl md:text-4xl font-black leading-tight animate-fade-in">
                      {slide.title}
                    </h2>
                    <p className="text-lg md:text-xl text-white/90 font-medium">
                      {slide.subtitle}
                    </p>
                    <Link
                      href={slide.link}
                      className="inline-block bg-white text-blue-600 px-8 py-3.5 rounded-xl font-bold text-base hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 border-2 border-white hover:border-blue-100"
                    >
                      {slide.cta} →
                    </Link>
                  </div>

                  {/* Icon/Image */}
                  <div className="hidden lg:flex items-center justify-center">
                    <div className="text-[200px] animate-bounce-slow opacity-20">
                      {slide.icon}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-blue-600 rounded-full p-3 shadow-lg hover:shadow-xl transition-all z-10 border border-blue-100"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-blue-600 rounded-full p-3 shadow-lg hover:shadow-xl transition-all z-10 border border-blue-100"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all ${
              index === currentSlide
                ? 'w-12 bg-white'
                : 'w-3 bg-white/50 hover:bg-white/75'
            } h-3 rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
