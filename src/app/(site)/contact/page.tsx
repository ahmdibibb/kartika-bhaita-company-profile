import type { Metadata } from 'next'

import { PageIntro } from '@/components/PageIntro'
import { getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { absoluteURL, localizedPath } from '@/lib/paths'
import { createWhatsAppURL } from '@/lib/whatsapp'

export const revalidate = 300

const t = messages.contact

export async function generateMetadata(): Promise<Metadata> {
  const pathname = localizedPath('contact')

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: t.description,
    title: t.title
  }
}

export default async function ContactPage() {
  const content = await getSiteContent()

  return (
    <>
      <PageIntro
        description={t.description}
        eyebrow={t.eyebrow}
        title={t.title}
      />
      <section className="section section--contact">
        <div className="shell">
          <div className="contact-centered">
            <dl className="contact-details contact-details--centered">
              {content.company.email ? (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${content.company.email}`}>{content.company.email}</a>
                  </dd>
                </div>
              ) : null}
              {content.company.phone ? (
                <div>
                  <dt>Telepon</dt>
                  <dd>
                    <a href={`tel:${content.company.phone.replace(/\s/g, '')}`}>
                      {content.company.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {content.company.address ? (
                <div>
                  <dt>Alamat</dt>
                  <dd>{content.company.address}</dd>
                </div>
              ) : null}
              {content.company.workingHours ? (
                <div>
                  <dt>Jam kerja</dt>
                  <dd>{content.company.workingHours}</dd>
                </div>
              ) : null}
            </dl>

            {content.company.whatsappEnabled && content.company.whatsapp ? (
              <a
                className="button button--whatsapp"
                href={createWhatsAppURL(
                  content.company.whatsapp,
                  content.company.whatsappMessage,
                )}
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  )
}
