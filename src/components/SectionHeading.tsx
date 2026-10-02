import { cn } from '@/lib/utils'

type Props = {
  centered?: boolean
  description?: string
  eyebrow?: string
  light?: boolean
  title: string
}

export function SectionHeading({
  centered = false,
  description,
  eyebrow,
  light = false,
  title
}: Props) {
  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center')}>
      {eyebrow ? (
        <p
          className={cn(
            'text-xs md:text-sm font-semibold tracking-widest uppercase mb-2.5',
            light ? 'text-brand-light' : 'text-brand-deep'
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          'text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-3',
          light ? 'text-white' : 'text-brand-dark'
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'text-sm md:text-base leading-relaxed',
            light ? 'text-white/70' : 'text-brand-dark/70'
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
