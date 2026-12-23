import Link from 'next/link'

import type { MediaAsset } from '@/lib/types'
import { ResponsiveImage } from './ResponsiveImage'
import { cn } from '@/lib/utils'

type Props = {
  backHref: string
  backLabel: string
  description: string
  eyebrow: string
  image?: MediaAsset | null
  title: string
}

export function DetailHero({
  backHref,
  backLabel,
  description,
  eyebrow,
  image,
  title
}: Props) {
  const hasImage = Boolean(image)

  return (
    <section
      className={cn(
        'relative min-h-[40vh] md:min-h-[45vh] flex items-center overflow-hidden',
        hasImage ? 'bg-brand-dark text-white' : 'bg-brand-frost border-b border-brand-light text-brand-dark'
      )}
    >
      {image ? (
        <>
          <ResponsiveImage
            asset={image}
            className="absolute inset-0 w-full h-full object-cover"
            eager
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/75 to-brand-dark/45" />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #102B43 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}
        />
      )}

      <div className="relative z-10 shell py-10 md:py-14">
        <Link
          className={cn(
            'inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors mb-4',
            hasImage
              ? 'text-white/70 hover:text-white'
              : 'text-brand-dark/60 hover:text-brand-dark'
          )}
          href={backHref}
        >
          ← {backLabel}
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
          <div className="max-w-2xl">
            <p
              className={cn(
                'text-xs md:text-sm font-semibold tracking-widest uppercase mb-2',
                hasImage ? 'text-brand-light' : 'text-brand-deep'
              )}
            >
              {eyebrow}
            </p>

            <h1
              className={cn(
                'text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold leading-tight tracking-tight',
                hasImage ? 'text-white' : 'text-brand-dark'
              )}
            >
              {title}
            </h1>
          </div>

          {description ? (
            <div className="max-w-md lg:max-w-lg md:pb-1">
              <p
                className={cn(
                  'text-sm md:text-base leading-relaxed border-l-2 pl-4 py-0.5',
                  hasImage
                    ? 'text-white/80 border-brand-light/40'
                    : 'text-brand-dark/70 border-brand-deep/30'
                )}
              >
                {description}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
