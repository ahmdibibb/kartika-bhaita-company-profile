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
          <div className="contact-info-grid">
            {content.company.email ? (
              <div className="contact-info-card">
                <div className="contact-info-card__header">
                  <span className="contact-info-card__icon" aria-hidden="true">mark_email_read</span>
                  <h3>{t.emailLabel}</h3>
                </div>
                <div className="contact-info-card__body">
                  <p>
                    <a href={`mailto:${content.company.email}`}>{content.company.email}</a>
                  </p>
                  <div className="contact-info-card__meta">
                    <dt>{t.encryption}</dt>
                    <dd>{t.encryptionLevel}</dd>
                  </div>
                </div>
              </div>
            ) : null}

            {content.company.phone ? (
              <div className="contact-info-card">
                <div className="contact-info-card__header">
                  <span className="contact-info-card__icon" aria-hidden="true">phone_in_talk</span>
                  <h3>{t.phoneLabel}</h3>
                </div>
                <div className="contact-info-card__body">
                  <p>
                    <a href={`tel:${content.company.phone.replace(/\s/g, '')}`}>
                      {content.company.phone}
                    </a>
                  </p>
                  {content.company.workingHours ? (
                    <div className="contact-info-card__meta">
                      <dt>Jam Operasional</dt>
                      <dd>{content.company.workingHours}</dd>
                    </div>
                  ) : null}
                  <div className="contact-info-card__meta">
                    <dt>{t.operationalStatus}</dt>
                    <dd>{t.tenderActive}</dd>
                  </div>
                </div>
              </div>
            ) : null}

            {content.company.address ? (
              <div className="contact-info-card">
                <div className="contact-info-card__header">
                  <span className="contact-info-card__icon" aria-hidden="true">location_city</span>
                  <h3>{t.officeLabel}</h3>
                </div>
                <div className="contact-info-card__body">
                  <p>{content.company.address}</p>
                  <div className="contact-info-card__meta">
                    <dt>{t.datumGPS}</dt>
                    <dd>-6.2308° S, 106.8184° E</dd>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {content.company.whatsappEnabled && content.company.whatsapp ? (
            <div className="contact-verification">
              <p className="contact-verification__title">{t.verificationLabel}</p>
              <p className="contact-verification__description">{t.verificationDescription}</p>
              <p className="contact-verification__note">{t.verificationNote}</p>
              <div className="contact-verification__actions">
                <a
                  className="button button--whatsapp"
                  href={createWhatsAppURL(
                    content.company.whatsapp,
                    content.company.whatsappMessage,
                  )}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span aria-hidden="true">chat</span>
                  WhatsApp Bisnis Resmi
                </a>
                {content.company.phone ? (
                  <a
                    className="button button--ghost"
                    href={`tel:${content.company.phone.replace(/\s/g, '')}`}
                  >
                    <span aria-hidden="true">call</span>
                    Hubungi Kantor
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}
