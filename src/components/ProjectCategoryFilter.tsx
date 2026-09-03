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
    <nav className="project-filters" aria-label="Filter kategori proyek">
      <a
        aria-current={!selectedSlug ? 'page' : undefined}
        className={`project-filters__chip${!selectedSlug ? ' project-filters__chip--active' : ''}`}
        href="?"
      >
        {allLabel}
      </a>
      {categories.map((category) => {
        const active = selectedSlug === category.slug

        return (
          <a
            aria-current={active ? 'page' : undefined}
            className={`project-filters__chip${active ? ' project-filters__chip--active' : ''}`}
            href={`?kategori=${encodeURIComponent(category.slug)}`}
            key={category.id}
          >
            {category.name}
          </a>
        )
      })}
    </nav>
  )
}
