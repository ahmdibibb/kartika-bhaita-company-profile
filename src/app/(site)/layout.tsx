import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getSiteContent } from '@/lib/content'
import { absoluteURL, localizedPath } from '@/lib/paths'

import './styles.css'

type Props = {
  children: ReactNode
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent()
  const pathname = localizedPath('home')

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: content.seo.description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    openGraph: {
      description: content.seo.description,
      images: content.seo.image ? [{ url: content.seo.image.url }] : undefined,
      locale: 'id_ID',
      siteName: content.company.name,
      title: content.seo.title,
      type: 'website',
      url: absoluteURL(pathname)
    },
    robots: {
      follow: true,
      index: true
    },
    title: {
      default: content.seo.title,
      template: `%s — ${content.company.shortName}`
    }
  }
}

export default async function PublicLayout({ children }: Props) {
  const content = await getSiteContent()

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    address: content.company.address,
    email: content.company.email,
    foundingDate: content.company.establishedYear
      ? String(content.company.establishedYear)
      : undefined,
    logo: content.company.logo?.url,
    name: content.company.name,
    telephone: content.company.phone,
    url: absoluteURL(localizedPath('home'))
  }

  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;700;800;900&family=Material+Icons&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <Header
          company={content.company}
          navigation={content.navigation}
        />
        <main id="main-content">{children}</main>
        <Footer
          company={content.company}
          footer={content.footer}
          navigation={content.navigation}
        />
        <WhatsAppButton company={content.company} />

        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c')
          }}
          type="application/ld+json"
        />
      </body>
    </html>
  )
}
