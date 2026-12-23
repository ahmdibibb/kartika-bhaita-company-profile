import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { DetailHero } from '@/components/DetailHero'
import { ProjectCard } from '@/components/ProjectCard'
import { ResponsiveImage } from '@/components/ResponsiveImage'
import { getProjectBySlug, getProjects, getSiteSettings } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'
import { createWhatsAppURL } from '@/lib/whatsapp'

export const revalidate = 300

type Props = {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({ slug: project.slug }))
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

  const [projects, settings] = await Promise.all([
    getProjects(),
    getSiteSettings()
  ])
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  const t = messages.projects
  const whatsappURL = settings.company.whatsappEnabled && settings.company.whatsapp
    ? createWhatsAppURL(settings.company.whatsapp, settings.company.whatsappMessage)
    : undefined

  const statusLabel = project.projectStatus
    ? t[
        ({
          completed: 'statusCompleted',
          'in-progress': 'statusInProgress',
          planned: 'statusPlanned'
        } as const)[project.projectStatus as 'completed' | 'in-progress' | 'planned'] || 'status' as keyof typeof t
      ]
    : null

  const related = projects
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

      {/* Facts Card strip */}
      <div className="shell -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-gravel p-6 shadow-md grid grid-cols-2 md:grid-cols-4 gap-6">
          {project.client ? (
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-concrete uppercase tracking-wider mb-1">
                {t.client}
              </span>
              <strong className="text-sm md:text-base font-semibold text-steel">
                {project.client}
              </strong>
            </div>
          ) : null}
          {project.location ? (
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-concrete uppercase tracking-wider mb-1">
                {t.location}
              </span>
              <strong className="text-sm md:text-base font-semibold text-steel">
                {project.location}
              </strong>
            </div>
          ) : null}
          {project.completionYear ? (
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-concrete uppercase tracking-wider mb-1">
                {t.year}
              </span>
              <strong className="text-sm md:text-base font-semibold text-steel">
                {project.completionYear}
              </strong>
            </div>
          ) : null}
          {statusLabel ? (
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-concrete uppercase tracking-wider mb-1">
                {t.status}
              </span>
              <strong className="text-sm md:text-base font-semibold text-brand">
                {statusLabel}
              </strong>
            </div>
          ) : null}
        </div>
      </div>

      {/* Body Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="shell grid grid-cols-1 md:grid-cols-4 gap-12">
          <aside className="md:col-span-1">
            <div className="sticky top-28 p-5 bg-limestone rounded-2xl border border-gravel">
              <span className="text-xs font-mono text-brand font-semibold tracking-wider block mb-2">
                {messages.common.projectLabel}
              </span>
              <p className="text-sm font-semibold text-steel">
                {project.category || project.title}
              </p>
              {project.location ? (
                <p className="mt-1 text-xs text-concrete">{project.location}</p>
              ) : null}
              <div className="mt-5 pt-4 border-t border-gravel space-y-2">
                <Link
                  className="block text-center rounded-full bg-brand-dark px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-deep transition-colors"
                  href={localizedPath('contact')}
                >
                  {messages.contact.title}
                </Link>
                {whatsappURL ? (
                  <a
                    className="block text-center rounded-full border border-brand-dark/15 bg-white px-4 py-2.5 text-sm font-medium text-brand-dark hover:border-brand-dark transition-colors"
                    href={whatsappURL}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {messages.common.whatsapp}
                  </a>
                ) : null}
              </div>
            </div>
          </aside>

          <div className="md:col-span-3 max-w-3xl space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.overview}</h2>
              <div className="space-y-4 text-brand-dark/80 leading-relaxed text-base md:text-lg">
                {project.description.split(/\n{2,}/).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {project.scopeOfWork ? (
              <section>
                <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.scope}</h2>
                <div className="space-y-4 text-brand-dark/80 leading-relaxed text-base md:text-lg">
                  {project.scopeOfWork.split(/\n{2,}/).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ) : null}

            {project.technicalSpecifications ? (
              <section>
                <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.specifications}</h2>
                <div className="space-y-4 text-brand-dark/80 leading-relaxed text-base md:text-lg">
                  {project.technicalSpecifications.split(/\n{2,}/).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.gallery.length ? (
        <section className="py-16 bg-brand-frost/60 border-y border-brand-light" aria-labelledby="gallery-title">
          <div className="shell">
            <h2 className="text-2xl font-bold text-brand-dark mb-8 text-center" id="gallery-title">
              {t.gallery}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery.map((item, index) => (
                <figure
                  className="rounded-2xl overflow-hidden border border-brand-dark/10 bg-white shadow-xs flex flex-col"
                  key={`${item.image.id || item.image.url}-${index}`}
                >
                  <div className="aspect-[3/2] overflow-hidden bg-brand-frost">
                    <ResponsiveImage
                      asset={item.image}
                      className="w-full h-full object-cover"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                  {item.caption ? (
                    <figcaption className="p-4 text-xs md:text-sm text-brand-dark/60 italic">
                      {item.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related Projects */}
      {related.length ? (
        <section className="py-20 bg-white">
          <div className="shell">
            <h2 className="text-2xl font-bold text-brand-dark mb-8">{t.related}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
