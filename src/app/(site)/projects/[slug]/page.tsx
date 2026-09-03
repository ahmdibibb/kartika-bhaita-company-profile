import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DetailHero } from '@/components/DetailHero'
import { ProjectCard } from '@/components/ProjectCard'
import { ResponsiveImage } from '@/components/ResponsiveImage'
import { getProjectBySlug, getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'

export const revalidate = 300

type Props = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    return {}
  }

  const pathname = localizedPath('projects', slug)
  const image = project.seo?.image || project.heroImage || project.thumbnail

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: project.seo?.description || project.summary,
    openGraph: {
      description: project.seo?.description || project.summary,
      images: image ? [{ url: image.url }] : undefined,
      title: project.seo?.title || project.title,
      type: 'article',
      url: absoluteURL(pathname)
    },
    title: project.seo?.title || project.title
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params

  const [project, content] = await Promise.all([
    getProjectBySlug(slug),
    getSiteContent()
  ])

  if (!project) {
    notFound()
  }

  const t = messages.projects

  const statusLabel = project.projectStatus
    ? t[
        ({
          completed: 'statusCompleted',
          'in-progress': 'statusInProgress',
          planned: 'statusPlanned'
        } as const)[project.projectStatus as 'completed' | 'in-progress' | 'planned'] || 'status' as keyof typeof t
      ]
    : null

  const related = content.projects
    .filter((candidate) => candidate.id !== project.id)
    .filter((candidate) =>
      project.categorySlug
        ? candidate.categorySlug === project.categorySlug
        : true,
    )
    .slice(0, 3)

  return (
    <>
      <DetailHero
        backHref={localizedPath('projects')}
        backLabel="Kembali ke proyek"
        description={project.summary}
        eyebrow={project.category || t.eyebrow}
        image={project.heroImage || project.thumbnail}
        title={project.title}
      />

      <div className="shell project-facts">
        {project.client ? (
          <div>
            <span>{t.client}</span>
            <strong>{project.client}</strong>
          </div>
        ) : null}
        {project.location ? (
          <div>
            <span>{t.location}</span>
            <strong>{project.location}</strong>
          </div>
        ) : null}
        {project.completionYear ? (
          <div>
            <span>{t.year}</span>
            <strong>{project.completionYear}</strong>
          </div>
        ) : null}
        {statusLabel ? (
          <div>
            <span>{t.status}</span>
            <strong>{statusLabel}</strong>
          </div>
        ) : null}
      </div>

      <section className="shell detail-body">
        <aside className="detail-body__rail">{messages.common.projectLabel} / {project.slug.toUpperCase()}</aside>
        <div className="detail-body__content detail-body__content--wide">
          <section>
            <h2>{t.overview}</h2>
            <div className="prose-text">
              {project.description.split(/\n{2,}/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {project.scopeOfWork ? (
            <section>
              <h2>{t.scope}</h2>
              <div className="prose-text">
                {project.scopeOfWork.split(/\n{2,}/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ) : null}

          {project.technicalSpecifications ? (
            <section>
              <h2>{t.specifications}</h2>
              <div className="prose-text">
                {project.technicalSpecifications.split(/\n{2,}/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>

      {project.gallery.length ? (
        <section className="shell project-gallery" aria-labelledby="gallery-title">
          <h2 className="visually-hidden" id="gallery-title">
            {t.gallery}
          </h2>
          {project.gallery.map((item, index) => (
            <figure key={`${item.image.id || item.image.url}-${index}`}>
              <ResponsiveImage
                asset={item.image}
                className="project-gallery__image"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              {item.caption ? <figcaption>{item.caption}</figcaption> : null}
            </figure>
          ))}
        </section>
      ) : null}

      {related.length ? (
        <section className="section section--light related-projects">
          <div className="shell">
            <h2>{t.related}</h2>
            <div className="project-grid project-grid--listing">
              {related.map((candidate) => (
                <ProjectCard
                  key={candidate.id}
                  project={candidate}
                  viewLabel={messages.common.viewDetail}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
