import type { Metadata } from 'next'

import { PageIntro } from '@/components/PageIntro'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectCategoryFilter } from '@/components/ProjectCategoryFilter'
import { getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'

export const revalidate = 300

const t = messages.projects

type Props = {
  searchParams: Promise<{
    kategori?: string | string[]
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
  const content = await getSiteContent()
  const params = await searchParams
  const requestedSlug = Array.isArray(params.kategori)
    ? params.kategori[0]
    : params.kategori
  const selectedSlug = content.projectCategories.some(
    (category) => category.slug === requestedSlug
  )
    ? requestedSlug
    : undefined
  const visibleProjects = selectedSlug
    ? content.projects.filter((project) => project.categorySlug === selectedSlug)
    : content.projects

  return (
    <>
      <PageIntro
        description={t.description}
        eyebrow={t.eyebrow}
        title={t.title}
      />
      <section className="section section--white">
        <div className="shell">
          <ProjectCategoryFilter
            allLabel={t.allCategories}
            categories={content.projectCategories}
            selectedSlug={selectedSlug}
          />
          {visibleProjects.length ? (
            <div className="project-grid project-grid--listing">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewLabel={messages.common.viewDetail}
                />
              ))}
            </div>
          ) : (
            <div className="verified-empty">
              <span>{messages.common.portfolioLabel} / {messages.common.updateLabel}</span>
              <p>{selectedSlug ? t.emptyCategory : t.empty}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
