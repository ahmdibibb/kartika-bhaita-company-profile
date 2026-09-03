import type { Metadata } from 'next'

import { PageIntro } from '@/components/PageIntro'
import { ProjectCard } from '@/components/ProjectCard'
import { getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'

export const revalidate = 300

const t = messages.projects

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

export default async function ProjectsPage() {
  const content = await getSiteContent()

  return (
    <>
      <PageIntro
        description={t.description}
        eyebrow={t.eyebrow}
        title={t.title}
      />
      <section className="section section--white">
        <div className="shell">
          {content.projects.length ? (
            <div className="project-grid project-grid--listing">
              {content.projects.map((project) => (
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
              <p>Belum ada proyek terverifikasi yang dipublikasikan.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
