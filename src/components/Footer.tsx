import { Footer as SiteFooter } from '@/components/ui/footer'
import type {
  CompanyContent
} from '@/lib/types'

type Props = {
  company: CompanyContent
}

export function Footer({ company }: Props) {
  return (
    <SiteFooter
      address={company.address}
      companyName={company.name}
      email={company.email}
      phone={company.phone}
      whatsapp={company.whatsappEnabled ? company.whatsapp : undefined}
    />
  )
}
