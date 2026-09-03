import { createWhatsAppURL } from '@/lib/whatsapp'
import type { CompanyContent } from '@/lib/types'

type Props = {
  company: CompanyContent
}

export function WhatsAppButton({ company }: Props) {
  if (!company.whatsappEnabled || !company.whatsapp) {
    return null
  }

  return (
    <a
      aria-label="Hubungi melalui WhatsApp"
      className="whatsapp-button"
      href={createWhatsAppURL(company.whatsapp, company.whatsappMessage)}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true">WA</span>
      <span className="whatsapp-button__label">
        WhatsApp kami
      </span>
    </a>
  )
}
