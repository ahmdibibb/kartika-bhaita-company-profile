import { MessageCircle } from 'lucide-react'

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
      className="fixed bottom-6 right-6 z-40 bg-[#16a34a] hover:bg-[#15803d] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2.5 text-sm font-semibold min-h-[44px] min-w-[44px]"
      href={createWhatsAppURL(company.whatsapp, company.whatsappMessage)}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">
        Hubungi WhatsApp
      </span>
    </a>
  )
}
