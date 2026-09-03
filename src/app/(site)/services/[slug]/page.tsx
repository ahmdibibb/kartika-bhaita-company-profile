import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ContactForm } from '@/components/ContactForm'
import { DetailHero } from '@/components/DetailHero'
import { getServiceBySlug } from '@/lib/content'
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
  const service = await getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const t = messages.services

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

      <section className="shell detail-body">
        <aside className="detail-body__rail">{messages.common.serviceLabel} / {service.slug.toUpperCase()}</aside>
        <div className="detail-body__content">
          <section>
            <h2>{t.overview}</h2>
            <div className="prose-text">
              {service.body.split(/\n{2,}/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="section section--contact">
        <div className="shell contact-grid">
          <div>
            <p className="eyebrow eyebrow--light">
              Permintaan pekerjaan
            </p>
            <h2 className="contact-title">
              Diskusikan lingkup pekerjaan
            </h2>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
