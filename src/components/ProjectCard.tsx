import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'

import { ResponsiveImage } from '@/components/ResponsiveImage'
import { localizedPath } from '@/lib/paths'
import type { ProjectContent } from '@/lib/types'

type Props = {
  project: ProjectContent
  viewLabel: string
}

export function ProjectCard({ project, viewLabel }: Props) {
  const image = project.thumbnail || project.heroImage

  return (
    <article className="group bg-white border border-brand-dark/10 rounded-2xl overflow-hidden hover:shadow-lg hover:border-brand-dark/30 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      {/* Thumbnail Container */}
      <div className="aspect-[16/10] overflow-hidden bg-brand-frost relative w-full">
        {image ? (
          <ResponsiveImage
            asset={image}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-brand-dark/30 font-bold text-3xl tracking-widest bg-brand-frost"
            aria-hidden="true"
          >
            KB
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
          {project.category ? (
            <span className="bg-brand-dark/80 backdrop-blur-xs text-white text-xs font-medium px-3 py-1 rounded-full shadow-xs border border-white/10">
              {project.category}
            </span>
          ) : <span />}

          {project.featured ? (
            <span className="bg-accent text-brand-dark text-xs font-semibold px-3 py-1 rounded-full shadow-xs border border-accent-light/40">
              Unggulan
            </span>
          ) : null}
        </div>

        {/* Floating Location Badge */}
        {project.location ? (
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs text-brand-dark text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs border border-brand-dark/10 z-10">
            <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-brand shrink-0" />
            <span className="truncate max-w-[200px]">{project.location}</span>
          </div>
        ) : null}
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-brand-dark/50 mb-2">
            {project.completionYear ? (
              <span className="font-mono">{project.completionYear}</span>
            ) : null}
            {project.completionYear && project.projectStatus ? <span>•</span> : null}
            {project.projectStatus ? (
              <span className="uppercase tracking-wider text-[11px] font-semibold text-brand-deep">
                {project.projectStatus === 'completed'
                  ? 'Selesai'
                  : project.projectStatus === 'in-progress'
                    ? 'Dalam Pengerjaan'
                    : 'Direncanakan'}
              </span>
            ) : null}
          </div>

          <h3 className="font-bold text-brand-dark text-lg leading-snug mb-2 group-hover:text-brand-deep transition-colors line-clamp-2">
            {project.title}
          </h3>
          <p className="text-brand-dark/70 text-sm leading-relaxed line-clamp-2 mb-4">
            {project.summary}
          </p>
        </div>

        <div className="pt-4 border-t border-brand-dark/10 flex items-center justify-between mt-auto">
          <span className="text-xs font-medium text-brand-dark/50">
            Portofolio Resmi
          </span>
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark group-hover:text-brand-deep transition-colors"
            href={localizedPath('projects', project.slug)}
          >
            <span>{viewLabel}</span>
            <div className="w-6 h-6 rounded-full bg-brand-frost text-brand-dark group-hover:bg-brand-dark group-hover:text-white flex items-center justify-center transition-all">
              <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      </div>
    </article>
  )
}
