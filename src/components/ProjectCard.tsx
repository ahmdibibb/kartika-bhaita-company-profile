import { localizedPath } from '@/lib/paths'
import type { ProjectContent } from '@/lib/types'

import { ResponsiveImage } from './ResponsiveImage'

type Props = {
  project: ProjectContent
  viewLabel: string
}

export function ProjectCard({ project, viewLabel }: Props) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        {project.thumbnail || project.heroImage ? (
          <ResponsiveImage
            asset={(project.thumbnail || project.heroImage)!}
            className="project-card__image"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="blueprint-placeholder blueprint-placeholder--project" aria-hidden="true">
            KB
          </div>
        )}
      </div>
      <div className="project-card__body">
        <p className="project-card__meta">
          {project.category ? <span>{project.category}</span> : null}
          {project.completionYear ? <span>{project.completionYear}</span> : null}
        </p>
        <h3>{project.title}</h3>
        {project.location ? <p className="project-card__location">{project.location}</p> : null}
        <p>{project.summary}</p>
        <a className="text-link" href={localizedPath('projects', project.slug)}>
          {viewLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}
