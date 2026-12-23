import {
  Barlow,
  Montserrat,
  Oswald,
  Playfair_Display,
  Raleway,
  Roboto_Slab
} from 'next/font/google'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getSiteSettings } from '@/lib/content'
import { absoluteURL, localizedPath } from '@/lib/paths'

import './styles.css'

const barlow = Barlow({
  subsets: ['latin'],
  variable: '--font-primary',
  display: 'swap',
  weight: ['400', '500', '600', '700']
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display-playfair',
  display: 'swap',
  weight: '700'
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-display-oswald',
  display: 'swap',
  weight: '500'
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-display-montserrat',
  display: 'swap',
  weight: '700'
})

const robotoSlab = Roboto_Slab({
  subsets: ['latin'],
  variable: '--font-display-roboto-slab',
  display: 'swap',
  weight: '600'
})

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-display-raleway',
  display: 'swap',
  weight: '700'
})

const fontVariables = [
  barlow.variable,
  playfairDisplay.variable,
  oswald.variable,
  montserrat.variable,
  robotoSlab.variable,
  raleway.variable
].join(' ')

type Props = {
  children: ReactNode
}

export async function generateMetadata(): Promise<Metadata> {
  const { company, seo } = await getSiteSettings()
  const pathname = localizedPath('home')

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description: seo.description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    openGraph: {
      description: seo.description,
      images: seo.image ? [{ url: seo.image.url }] : undefined,
      locale: 'id_ID',
      siteName: company.name,
      title: seo.title,
      type: 'website',
      url: absoluteURL(pathname)
    },
    robots: {
      follow: true,
      index: true
    },
    title: {
      default: seo.title,
      template: `%s — ${company.shortName}`
    }
  }
}

export default async function PublicLayout({ children }: Props) {
  const { company, navigation } = await getSiteSettings()

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    address: company.address,
    email: company.email,
    foundingDate: company.establishedYear
      ? String(company.establishedYear)
      : undefined,
    logo: company.logo?.url,
    name: company.name,
    telephone: company.phone,
    url: absoluteURL(localizedPath('home'))
  }

  return (
    <html className={fontVariables} lang="id">
      <body className={barlow.className}>
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <Header
          company={company}
          navigation={navigation}
        />
        <main id="main-content">{children}</main>
        <Footer
          company={company}
        />
        <WhatsAppButton company={company} />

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
