'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { ResponsiveImage } from '@/components/ResponsiveImage'
import type { ServiceContent } from '@/lib/types'
import { cn } from '@/lib/utils'

type Props = {
  services: ServiceContent[]
}

export function ServicesCarousel({ services }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll])

  const scroll = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const cardWidth = el.querySelector('[data-card]')?.clientWidth ?? 340
    const gap = 16
    const delta = direction === 'left' ? -(cardWidth + gap) : cardWidth + gap
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }, [])

  if (!services.length) return null

  return (
    <div className="relative group/carousel">
      {/* Scrollable track */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 hide-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {services.map((service) => (
          <div
            data-card
            key={service.id}
            className="group relative flex-shrink-0 snap-start overflow-hidden
                       w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px]
                       h-[380px] sm:h-[420px] md:h-[460px] lg:h-[500px]"
          >
            {/* Photo background — static, no zoom/scale animation */}
            <div className="absolute inset-0">
              {service.coverImage ? (
                <ResponsiveImage
                  asset={service.coverImage}
                  className="w-full h-full object-cover"
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 360px, 320px"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-brand-dark/90 to-brand-deep/70 flex items-center justify-center">
                  <span className="text-white/20 text-6xl font-bold font-mono">
                    {String(services.indexOf(service) + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>

            {/* Transparent light blue overlay as hover indicator */}
            <div className="absolute inset-0 bg-[#5BA4CF]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />

            {/* Gradient scrim — bottom-heavy for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

            {/* Title overlay (display only, no redirect) */}
            <div className="relative z-20 h-full p-6 md:p-8 flex flex-col justify-end text-center">
              <h3 className="text-white text-lg md:text-xl lg:text-2xl font-bold leading-snug drop-shadow-md">
                {service.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <div className="absolute -bottom-14 right-0 flex items-center gap-3">
        <button
          aria-label="Scroll kiri"
          className={cn(
            'w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300',
            canScrollLeft
              ? 'border-brand-dark/20 text-brand-dark hover:bg-brand-dark hover:text-white cursor-pointer'
              : 'border-brand-dark/10 text-brand-dark/20 cursor-not-allowed'
          )}
          disabled={!canScrollLeft}
          onClick={() => scroll('left')}
          type="button"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          aria-label="Scroll kanan"
          className={cn(
            'w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300',
            canScrollRight
              ? 'border-brand-dark/20 text-brand-dark hover:bg-brand-dark hover:text-white cursor-pointer'
              : 'border-brand-dark/10 text-brand-dark/20 cursor-not-allowed'
          )}
          disabled={!canScrollRight}
          onClick={() => scroll('right')}
          type="button"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
