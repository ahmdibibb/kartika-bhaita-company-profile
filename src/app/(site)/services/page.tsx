import type { Metadata } from 'next'

import { PageIntro } from '@/components/PageIntro'
import { ServiceCard } from '@/components/ServiceCard'
import { getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'

export const revalidate = 300

const t = messages.services

export async function generateMetadata(): Promise<Metadata> {
  const pathname = localizedPath('services')

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: t.description,
    title: t.title
  }
}

export default async function ServicesPage() {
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
          {content.services.length ? (
            <div className="service-grid service-grid--listing">
              {content.services.map((service, index) => (
                <ServiceCard
                  index={index}
                  key={service.id}
                  service={service}
                  viewLabel={messages.common.viewDetail}
                />
              ))}
            </div>
          ) : (
            <div className="verified-empty">
              <span>{messages.common.capabilitiesLabel} / {messages.common.updateLabel}</span>
              <p>Belum ada layanan yang dipublikasikan.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
