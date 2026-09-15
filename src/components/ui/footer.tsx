interface FooterProps {
  companyName: string
  address?: string
  email?: string
  phone?: string
  whatsapp?: string
}

export function Footer({
  companyName,
  address,
  email,
  phone,
  whatsapp
}: FooterProps) {
  const hasLocation = Boolean(address)
  const hasContact = Boolean(email || phone || whatsapp)

  return (
    <footer className="site-footer relative border-t border-zinc-200 bg-zinc-50 py-10 text-zinc-600 lg:py-14">
      <div className="mx-auto max-w-[var(--shell)] px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-12">
          <div className="md:col-span-5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold text-white shadow-sm">
                KB
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-zinc-900">
                {companyName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
              Mitra terpercaya jasa konstruksi, konsultan struktur, dan solusi keteknikan sipil terintegrasi dengan standar keandalan tinggi.
            </p>
          </div>

          <div className="md:col-span-4 lg:col-span-4">
            {hasLocation ? (
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-900">
                  Kantor Operasional
                </h3>
                <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-600">{address}</p>
              </div>
            ) : null}
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            {hasContact ? (
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-900">
                  Hubungi Kami
                </h3>
                <ul className="space-y-1.5 text-sm leading-relaxed text-zinc-600">
                  {email ? (
                    <li>
                      <a
                        className="transition-colors hover:text-zinc-900"
                        href={`mailto:${email}`}
                      >
                        {email}
                      </a>
                    </li>
                  ) : null}
                  {phone ? (
                    <li>
                      <a
                        className="transition-colors hover:text-zinc-900"
                        href={`tel:${phone.replace(/\s/g, '')}`}
                      >
                        {phone}
                      </a>
                    </li>
                  ) : null}
                  {whatsapp ? (
                    <li>
                      <a
                        className="inline-flex items-center gap-1.5 text-emerald-600 transition-colors hover:text-emerald-700"
                        href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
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

        <div className="mt-10 border-t border-zinc-200 pt-6 text-center text-xs text-zinc-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} {companyName}. Hak cipta dilindungi undang-undang.</p>
          <p className="mt-2 sm:mt-0 text-zinc-500">Standar Mutu & Tata Kelola Perusahaan Terintegrasi</p>
        </div>
      </div>
    </footer>
  )
}
