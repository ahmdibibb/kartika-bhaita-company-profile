import { Globe } from 'lucide-react'
import type { ReactNode } from 'react'

import { Footer as SiteFooter } from '@/components/ui/footer'
import { localizeCMSLink, localizedPath, safePublicURL } from '@/lib/paths'
import type {
  CompanyContent,
  FooterContent,
  NavigationContent
} from '@/lib/types'

type Props = {
  company: CompanyContent
  footer: FooterContent
  navigation: NavigationContent
}

function BrandIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  )
}

function socialIcon(platform: string): ReactNode {
  switch (platform) {
    case 'linkedin':
      return (
        <BrandIcon>
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
        </BrandIcon>
      )
    case 'instagram':
      return (
        <BrandIcon>
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98C23.99 15.67 24 15.26 24 12s-.01-3.67-.07-4.95C23.73 2.69 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-10.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44Z" />
        </BrandIcon>
      )
    case 'youtube':
      return (
        <BrandIcon>
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.55 12 3.55 12 3.55s-7.54 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.5 9.38.5 9.38.5s7.54 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
        </BrandIcon>
      )
    default:
      return <Globe className="h-5 w-5" />
  }
}

export function Footer({ company, footer, navigation }: Props) {
  const brandName = company.shortName || company.name
  const homeURL = localizedPath('home')
  const seenUrls = new Set<string>([homeURL])
  const mainLinks = [
    { href: homeURL, label: 'Beranda' },
    ...navigation.items
      .map((item) => ({
        href: localizeCMSLink(item.url),
        label: item.label
      }))
      .filter((item) => {
        if (!item.href || seenUrls.has(item.href)) {
          return false
        }

        seenUrls.add(item.href)
        return true
      })
  ]
  const legalLinks = footer.legalLinks
    .map((item) => {
      const href = safePublicURL(item.url) || localizeCMSLink(item.url)

      return href ? { href, label: item.label } : null
    })
    .filter((item): item is { href: string; label: string } => item !== null)
  const socialLinks = company.socialLinks
    .map((item) => {
      const href = safePublicURL(item.url)

      return href
        ? {
            href,
            icon: socialIcon(item.platform),
            label: item.label || item.platform
          }
        : null
    })
    .filter(
      (item): item is { href: string; icon: ReactNode; label: string } =>
        item !== null
    )

  const logo = company.logo ? (
    <img
      alt=""
      className="h-10 w-auto"
      height={company.logo.height}
      src={company.logo.url}
      width={company.logo.width}
    />
  ) : (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-xs font-bold tracking-wide"
    >
      KB
    </span>
  )

  return (
    <SiteFooter
      brandName={brandName}
      copyright={{
        license: 'Hak cipta dilindungi',
        text: `© ${new Date().getFullYear()} ${company.name}`
      }}
      homeHref={homeURL}
      legalLinks={legalLinks}
      logo={logo}
      mainLinks={mainLinks}
      socialLinks={socialLinks}
    />
  )
}
