import { localizedPath } from '@/lib/paths'
import type { ServiceContent } from '@/lib/types'

import { ResponsiveImage } from './ResponsiveImage'

type Props = {
  index: number
  service: ServiceContent
  viewLabel: string
}

export function ServiceCard({ index, service, viewLabel }: Props) {
  return (
    <article className="service-card">
      <div className="service-card__media">
        {service.coverImage ? (
          <ResponsiveImage
            asset={service.coverImage}
            className="service-card__image"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="blueprint-placeholder" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </div>
        )}
      </div>
      <div className="service-card__body">
        <p className="service-card__number">
          {String(index + 1).padStart(2, '0')} / Layanan
        </p>
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <a className="text-link" href={localizedPath('services', service.slug)}>
          {viewLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}
