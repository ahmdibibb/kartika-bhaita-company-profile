import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { DetailHero } from '@/components/DetailHero'
import { getServiceBySlug, getServices, getSiteSettings } from '@/lib/content'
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
  const services = await getServices()
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    return {}
  }

  const pathname = localizedPath('services', slug)

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: service.seo?.description || service.summary,
    openGraph: {
      description: service.seo?.description || service.summary,
      images: service.seo?.image
        ? [{ url: service.seo.image.url }]
        : service.coverImage
          ? [{ url: service.coverImage.url }]
          : undefined,
      title: service.seo?.title || service.title,
      type: 'article',
      url: absoluteURL(pathname)
    },
    title: service.seo?.title || service.title
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const [service, settings] = await Promise.all([
    getServiceBySlug(slug),
    getSiteSettings()
  ])

  if (!service) {
    notFound()
  }

  const t = messages.services
  const whatsappURL = settings.company.whatsappEnabled && settings.company.whatsapp
    ? createWhatsAppURL(settings.company.whatsapp, settings.company.whatsappMessage)
    : undefined

  return (
    <>
      <DetailHero
        backHref={localizedPath('services')}
        backLabel="Kembali ke layanan"
        description={service.summary}
        eyebrow={t.eyebrow}
        image={service.coverImage}
        title={service.title}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="shell grid grid-cols-1 md:grid-cols-4 gap-12">
          <aside className="md:col-span-1">
            <div className="sticky top-28 p-5 bg-brand-frost rounded-2xl border border-brand-light shadow-2xs">
              <span className="text-xs font-mono text-brand-deep font-semibold tracking-wider block mb-2">
                {messages.common.serviceLabel}
              </span>
              <p className="text-sm font-semibold text-steel">
                {service.title}
              </p>
              {service.summary ? (
                <p className="mt-2 text-xs leading-relaxed text-concrete">
                  {service.summary}
                </p>
              ) : null}
              <div className="mt-5 pt-4 border-t border-brand-light space-y-2">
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
          <div className="md:col-span-3 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-6">
              {t.overview}
            </h2>
            <div className="space-y-4 text-brand-dark/80 text-base md:text-lg leading-relaxed">
              {service.body.split(/\n{2,}/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
