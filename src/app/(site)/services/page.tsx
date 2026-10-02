import type { Metadata } from 'next'

import { PageIntro } from '@/components/PageIntro'
import { ServiceFlipCard } from '@/components/ServiceFlipCard'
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
      <section className="py-20 md:py-28 bg-white">
        <div className="shell">
          {content.services.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.services.map((service) => (
                <ServiceFlipCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="bg-brand-frost/60 border border-brand-light rounded-2xl p-12 text-center text-brand-dark/70">
              <span className="text-xs font-mono text-brand-dark/50 uppercase tracking-widest block mb-2">
                {messages.common.capabilitiesLabel} / {messages.common.updateLabel}
              </span>
              <p>Belum ada layanan yang dipublikasikan.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

