import Link from 'next/link'

import { cn } from '@/lib/utils'
import type { ProjectCategoryContent } from '@/lib/types'

type Props = {
  allLabel: string
  categories: ProjectCategoryContent[]
  selectedSlug?: string
}

export function ProjectCategoryFilter({
  allLabel,
  categories,
  selectedSlug
}: Props) {
  if (!categories.length) {
    return null
  }

  return (
    <nav className="flex flex-wrap gap-2 mb-8" aria-label="Filter kategori proyek">
      <Link
        aria-current={!selectedSlug ? 'page' : undefined}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-all inline-block',
          !selectedSlug
            ? 'bg-brand-dark text-white shadow-xs font-semibold'
            : 'bg-brand-frost border border-brand-light text-brand-dark/80 hover:bg-brand-dark hover:text-white'
        )}
        href="?"
      >
        {allLabel}
      </Link>
      {categories.map((category) => {
        const active = selectedSlug === category.slug

        return (
          <Link
            aria-current={active ? 'page' : undefined}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-all inline-block',
              active
                ? 'bg-brand-dark text-white shadow-xs font-semibold'
                : 'bg-brand-frost border border-brand-light text-brand-dark/80 hover:bg-brand-dark hover:text-white'
            )}
            href={`?kategori=${encodeURIComponent(category.slug)}`}
            key={category.id}
          >
            {category.name}
          </Link>
        )
      })}
    </nav>
  )
}
