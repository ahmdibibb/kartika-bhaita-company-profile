'use client'

import { useState } from 'react'
import { ArrowUpRight, RotateCcw } from 'lucide-react'

import { ResponsiveImage } from '@/components/ResponsiveImage'
import type { ServiceContent } from '@/lib/types'
import { cn } from '@/lib/utils'

type Props = {
  service: ServiceContent
}

export function ServiceFlipCard({ service }: Props) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      aria-label={`${service.title} - Klik atau arahkan kursor untuk lihat detail`}
      className="flip-card-wrapper w-full h-[420px] md:h-[450px] cursor-pointer select-none"
      onClick={() => setIsFlipped((prev) => !prev)}
      onMouseLeave={() => setIsFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setIsFlipped((prev) => !prev)
        }
      }}
    >
      <div
        className={cn(
          'flip-card-inner',
          isFlipped && 'is-flipped'
        )}
      >
        {/* SISI DEPAN (FRONT FACE) */}
        <div
          className="flip-card-front bg-brand-frost border border-brand-light flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
        >
          {/* Gambar Layanan - bersih tanpa gradasi penutup */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-frost shrink-0">
            {service.coverImage ? (
              <ResponsiveImage
                asset={service.coverImage}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-brand-dark/10 to-brand-deep/10 flex items-center justify-center">
                <span className="text-brand-dark/20 text-3xl font-bold tracking-wider uppercase font-mono">
                  {service.title.slice(0, 3)}
                </span>
              </div>
            )}
          </div>

          {/* Konten Depan: Judul di dalam garis & 'lihat detail' di pojok kanan bawah */}
          <div className="flex-1 flex flex-col justify-between p-6 md:p-7">
            {/* Judul di dalam garis */}
            <div className="border-y border-brand-dark/20 py-4 my-auto">
              <h3 className="text-brand-dark text-lg md:text-xl font-bold leading-snug group-hover:text-brand-deep transition-colors">
                {service.title}
              </h3>
            </div>

            {/* Pojok kanan bawah: lihat detail */}
            <div className="flex justify-end items-center pt-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-dark group-hover:text-brand-deep transition-colors">
                <span className="capitalize">lihat detail</span>
                <span className="w-6 h-6 bg-white text-brand-dark flex items-center justify-center shadow-2xs group-hover:bg-brand-dark group-hover:text-white transition-colors">
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* SISI BELAKANG (BACK FACE) */}
        <div
          className="flip-card-back bg-gradient-to-b from-[#102B43] to-[#0D2235] text-white p-6 md:p-8 flex flex-col justify-between shadow-lg border border-brand-deep"
        >
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/15">
              <span className="text-xs font-mono text-brand-light uppercase tracking-wider">
                Solusi Teknis
              </span>
              <span className="text-xs text-white/50 flex items-center gap-1.5 font-mono">
                <span>Balik</span>
                <RotateCcw className="w-3.5 h-3.5" />
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white leading-snug mb-3">
              {service.title}
            </h3>
          </div>

          {/* Penjelasan Detail */}
          <div
            className="flex-1 overflow-y-auto pr-2 my-2 space-y-3 text-white/85 text-sm leading-relaxed custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {service.body ? (
              service.body.split(/\n{2,}/).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))
            ) : (
              <p>{service.summary}</p>
            )}
          </div>

          {/* Footer Sisi Belakang */}
          <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/60 mt-auto">
            <span>PT Kartika Bhaita</span>
            <span className="text-brand-light font-medium">
              Detail Lengkap
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
