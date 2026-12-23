import type { Metadata } from 'next'
import Link from 'next/link'

import { PageIntro } from '@/components/PageIntro'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectCategoryFilter } from '@/components/ProjectCategoryFilter'
import { getProjectCategories, getProjects } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'
import { cn } from '@/lib/utils'

export const revalidate = 300

const t = messages.projects
const PROJECTS_PER_PAGE = 12

type Props = {
  searchParams: Promise<{
    kategori?: string | string[]
    page?: string | string[]
  }>
}

export async function generateMetadata(): Promise<Metadata> {
  const pathname = localizedPath('projects')

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: t.description,
    title: t.title
  }
}

export default async function ProjectsPage({ searchParams }: Props) {
  const projects = await getProjects()
  const projectCategories = getProjectCategories()
  const params = await searchParams
  const requestedSlug = Array.isArray(params.kategori)
    ? params.kategori[0]
    : params.kategori
  const selectedSlug = projectCategories.some(
    (category) => category.slug === requestedSlug
  )
    ? requestedSlug
    : undefined

  const requestedPage = Array.isArray(params.page)
    ? params.page[0]
    : params.page
  const currentPage = Math.max(1, parseInt(requestedPage || '1', 10) || 1)

  const visibleProjects = selectedSlug
    ? projects.filter((project) => project.categorySlug === selectedSlug)
    : projects

  const totalPages = Math.ceil(visibleProjects.length / PROJECTS_PER_PAGE)
  const paginatedProjects = visibleProjects.slice(
    (currentPage - 1) * PROJECTS_PER_PAGE,
    currentPage * PROJECTS_PER_PAGE
  )

  const categoryQuery = selectedSlug ? `&kategori=${encodeURIComponent(selectedSlug)}` : ''

  return (
    <>
      <PageIntro
        description={t.description}
        eyebrow={t.eyebrow}
        title={t.title}
      />
      <section className="py-20 md:py-28 bg-white">
        <div className="shell">
          <ProjectCategoryFilter
            allLabel={t.allCategories}
            categories={projectCategories}
            selectedSlug={selectedSlug}
          />

          {paginatedProjects.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewLabel={messages.common.viewDetail}
                />
              ))}
            </div>
          ) : (
            <div className="bg-brand-frost/60 rounded-2xl p-12 text-center text-brand-dark/70 border border-brand-light">
              <span className="text-xs font-mono text-brand-dark/50 uppercase tracking-widest block mb-2">
                {messages.common.portfolioLabel} / {messages.common.updateLabel}
              </span>
              <p className="text-sm md:text-base text-brand-dark/70">{selectedSlug ? t.emptyCategory : t.empty}</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman"
              className="flex justify-center items-center gap-2 mt-12"
            >
              {/* Prev */}
              <Link
                aria-disabled={currentPage <= 1}
                className={cn(
                  'px-4 py-2 rounded-lg border text-sm font-medium transition-all',
                  currentPage <= 1
                    ? 'border-brand-dark/10 text-brand-dark/30 cursor-not-allowed opacity-40 pointer-events-none'
                    : 'border-brand-dark/15 text-brand-dark hover:border-brand-dark hover:bg-brand-frost'
                )}
                href={
                  currentPage > 1
                    ? `?page=${currentPage - 1}${categoryQuery}`
                    : '?'
                }
                tabIndex={currentPage <= 1 ? -1 : undefined}
              >
                ← Sebelumnya
              </Link>

              {/* Numbered — desktop only */}
              <div className="hidden md:flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Link
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={cn(
                      'w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-all',
                      page === currentPage
                        ? 'bg-brand-dark text-white shadow-xs font-semibold'
                        : 'border border-brand-dark/15 text-brand-dark hover:border-brand-dark hover:bg-brand-frost'
                    )}
                    href={`?page=${page}${categoryQuery}`}
                    key={page}
                  >
                    {page}
                  </Link>
                ))}
              </div>

              {/* Next */}
              <Link
                aria-disabled={currentPage >= totalPages}
                className={cn(
                  'px-4 py-2 rounded-lg border text-sm font-medium transition-all',
                  currentPage >= totalPages
                    ? 'border-gravel text-concrete cursor-not-allowed opacity-40 pointer-events-none'
                    : 'border-gravel text-steel hover:border-brand hover:bg-brand-frost'
                )}
                href={
                  currentPage < totalPages
                    ? `?page=${currentPage + 1}${categoryQuery}`
                    : '?'
                }
                tabIndex={currentPage >= totalPages ? -1 : undefined}
              >
                Berikutnya →
              </Link>
            </nav>
          )}
        </div>
      </section>
    </>
  )
}
