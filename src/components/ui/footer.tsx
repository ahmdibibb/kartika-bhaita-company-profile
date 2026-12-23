import type { MediaAsset } from '@/lib/types'
import { createWhatsAppURL } from '@/lib/whatsapp'

interface FooterProps {
  companyName: string
  address?: string
  email?: string
  logo?: MediaAsset | null
  phone?: string
  shortName?: string
  whatsapp?: string
}

export function Footer({
  companyName,
  address,
  email,
  logo,
  phone,
  shortName,
  whatsapp
}: FooterProps) {
  const hasLocation = Boolean(address)
  const hasContact = Boolean(email || phone || whatsapp)

  return (
    <footer className="bg-brand-frost text-brand-dark py-16 md:py-20 border-t border-brand-light">
      <div className="shell">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Kolom 1: Perusahaan */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              {logo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  alt={logo.alt || companyName}
                  className="h-10 md:h-11 w-auto object-contain max-w-[240px]"
                  height={logo.height}
                  src={logo.url}
                  width={logo.width}
                />
              ) : (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-dark text-white text-sm font-bold shadow-xs">
                    KB
                  </span>
                  <span className="text-xl font-bold tracking-tight text-brand-dark">
                    {shortName || companyName}
                  </span>
                </div>
              )}
            </div>
            <p className="text-brand-dark/70 text-sm leading-relaxed max-w-sm">
              Mitra terpercaya jasa konstruksi, konsultan struktur, dan solusi keteknikan sipil terintegrasi dengan standar keandalan tinggi dan kepatuhan mutu global.
            </p>
          </div>

          {/* Kolom 2: Kantor Operasional */}
          <div>
            {hasLocation ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark/60 font-mono mb-4">
                  Kantor Operasional
                </h3>
                <p className="whitespace-pre-line text-sm leading-relaxed text-brand-dark/70">
                  {address}
                </p>
              </div>
            ) : null}
          </div>

          {/* Kolom 3: Kontak */}
          <div>
            {hasContact ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark/60 font-mono mb-4">
                  Hubungi Kami
                </h3>
                <ul className="space-y-2.5 text-sm text-brand-dark/75">
                  {email ? (
                    <li>
                      <a
                        className="text-brand-dark/75 hover:text-brand-dark transition-colors font-medium"
                        href={`mailto:${email}`}
                      >
                        {email}
                      </a>
                    </li>
                  ) : null}
                  {phone ? (
                    <li>
                      <a
                        className="text-brand-dark/75 hover:text-brand-dark transition-colors font-medium"
                        href={`tel:${phone.replace(/\s/g, '')}`}
                      >
                        {phone}
                      </a>
                    </li>
                  ) : null}
                  {whatsapp ? (
                    <li>
                      <a
                        className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 transition-colors font-semibold"
                        href={createWhatsAppURL(whatsapp)}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>WhatsApp: {whatsapp}</span>
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-brand-light pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-brand-dark/50 gap-4">
          <p>© {new Date().getFullYear()} {companyName}. Hak cipta dilindungi undang-undang.</p>
          <p className="text-xs text-brand-dark/40 font-mono">Standar Mutu, Keselamatan & Tata Kelola Konstruksi Terintegrasi</p>
        </div>
      </div>
    </footer>
  )
}
