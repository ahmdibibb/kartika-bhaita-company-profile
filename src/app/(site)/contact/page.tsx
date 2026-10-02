import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle, Phone, PhoneCall } from 'lucide-react'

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
  const email = content.company.email
  const phone = content.company.phone
  const address = content.company.address
  const whatsappURL = content.company.whatsapp
    ? createWhatsAppURL(content.company.whatsapp, content.company.whatsappMessage)
    : undefined
  const telURL = phone ? `tel:${phone.replace(/\s/g, '')}` : undefined

  return (
    <>
      <PageIntro
        description={t.description}
        eyebrow={t.eyebrow}
        title={t.title}
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="shell">
          {/* Contact info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {email ? (
              <div className="bg-brand-frost rounded-2xl p-6 border border-brand-light flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Mail className="h-5 w-5 text-brand" aria-hidden="true" />
                    <h3 className="font-semibold text-brand-dark text-sm tracking-wide uppercase">
                      {t.emailLabel}
                    </h3>
                  </div>
                  <a
                    className="text-brand-deep font-semibold hover:text-brand transition-colors text-base break-all"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                </div>
                <div className="pt-4 border-t border-brand-light text-xs text-brand-dark/50 mt-6 flex justify-between">
                  <span>{t.encryption}</span>
                  <span className="font-mono text-brand-dark">{t.encryptionLevel}</span>
                </div>
              </div>
            ) : null}

            {phone ? (
              <div className="bg-brand-frost rounded-2xl p-6 border border-brand-light flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                    <h3 className="font-semibold text-brand-dark text-sm tracking-wide uppercase">
                      {t.phoneLabel}
                    </h3>
                  </div>
                  <a
                    className="text-brand-deep font-semibold hover:text-brand transition-colors text-base"
                    href={`tel:${phone.replace(/\s/g, '')}`}
                  >
                    {phone}
                  </a>
                  {content.company.workingHours ? (
                    <p className="text-brand-dark/60 text-xs mt-2">
                      Jam Kerja: {content.company.workingHours}
                    </p>
                  ) : null}
                </div>
                <div className="pt-4 border-t border-brand-light text-xs text-brand-dark/50 mt-6 flex justify-between">
                  <span>{t.operationalStatus}</span>
                  <span className="font-mono text-brand-dark">{t.tenderActive}</span>
                </div>
              </div>
            ) : null}

            {address ? (
              <div className="bg-brand-frost rounded-2xl p-6 border border-brand-light flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
                    <h3 className="font-semibold text-brand-dark text-sm tracking-wide uppercase">
                      {t.officeLabel}
                    </h3>
                  </div>
                  <p className="text-brand-dark/80 text-sm leading-relaxed whitespace-pre-line">
                    {address}
                  </p>
                </div>
                <div className="pt-4 border-t border-brand-light text-xs text-brand-dark/50 mt-6 flex justify-between">
                  <span>{t.datumGPS}</span>
                  <span className="font-mono text-brand-dark">-6.2308° S, 106.8184° E</span>
                </div>
              </div>
            ) : null}
          </div>

          {/* WhatsApp CTA panel */}
          {content.company.whatsappEnabled && whatsappURL ? (
            <div className="bg-brand-dark rounded-3xl p-8 md:p-12 text-white shadow-md border border-brand-dark/20">
              <p className="text-white/60 text-xs font-mono tracking-widest uppercase mb-3">
                {t.verificationLabel}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                {t.verificationDescription}
              </h2>
              <p className="text-white/70 mb-8 max-w-2xl leading-relaxed text-sm md:text-base">
                {t.verificationNote}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-full transition-colors inline-flex items-center gap-2 text-sm shadow-xs"
                  href={whatsappURL}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Bisnis Resmi
                </a>
                {telURL ? (
                  <a
                    className="border border-white/20 text-white font-medium px-6 py-3 rounded-full hover:bg-white/10 transition-colors inline-flex items-center gap-2 text-sm"
                    href={telURL}
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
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
