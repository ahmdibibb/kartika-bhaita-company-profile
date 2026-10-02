import { ArrowUpRight } from 'lucide-react'

import { localizedPath } from '@/lib/paths'
import type { ServiceContent } from '@/lib/types'
import { cn } from '@/lib/utils'

type Props = {
  index: number
  service: ServiceContent
  theme?: 'light' | 'dark'
  viewLabel: string
}

export function ServiceCard({
  index,
  service,
  theme = 'light',
  viewLabel
}: Props) {
  const formattedIndex = String(index + 1).padStart(2, '0')
  const isDark = theme === 'dark'

  return (
    <article
      className={cn(
        'rounded-2xl p-7 transition-all duration-300 group flex flex-col justify-between',
        isDark
          ? 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand/40 hover:-translate-y-1.5 hover:shadow-xl'
          : 'bg-white border border-brand-dark/10 hover:border-brand-dark/30 hover:-translate-y-1 hover:shadow-md'
      )}
    >
      <div>
        {/* Top bar: Architectural number + tag */}
        <div className="flex items-center justify-between mb-6">
          <span
            className={cn(
              'text-3xl font-mono font-bold tracking-tight',
              isDark ? 'text-brand' : 'text-brand-dark'
            )}
          >
            {formattedIndex}
          </span>
          <span
            className={cn(
              'text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border',
              isDark
                ? 'text-white/50 bg-white/5 border-white/10'
                : 'text-brand-deep/80 bg-brand-frost border-brand-light'
            )}
          >
            Layanan {formattedIndex}
          </span>
        </div>

        <h3
          className={cn(
            'font-bold text-xl leading-snug mb-3 transition-colors',
            isDark
              ? 'text-white group-hover:text-brand-light'
              : 'text-brand-dark group-hover:text-brand-deep'
          )}
        >
          {service.title}
        </h3>
        <p
          className={cn(
            'text-sm leading-relaxed mb-6 line-clamp-3',
            isDark ? 'text-white/70' : 'text-brand-dark/70'
          )}
        >
          {service.summary}
        </p>
      </div>

      <div
        className={cn(
          'pt-4 border-t flex items-center justify-between',
          isDark ? 'border-white/10' : 'border-brand-dark/10'
        )}
      >
        <span
          className={cn(
            'text-xs font-mono',
            isDark ? 'text-white/40' : 'text-brand-dark/40'
          )}
        >
          Solusi Teknis
        </span>
        <a
          className={cn(
            'inline-flex items-center gap-2 text-sm font-semibold transition-colors',
            isDark
              ? 'text-brand group-hover:text-white'
              : 'text-brand-dark group-hover:text-brand-deep'
          )}
          href={localizedPath('services', service.slug)}
        >
          <span>{viewLabel}</span>
          <div
            className={cn(
              'w-7 h-7 rounded-full flex items-center justify-center transition-all',
              isDark
                ? 'bg-white/10 group-hover:bg-brand group-hover:text-steel text-white'
                : 'bg-brand-frost group-hover:bg-brand-dark group-hover:text-white text-brand-dark'
            )}
          >
            <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </div>
        </a>
      </div>
    </article>
  )
}
