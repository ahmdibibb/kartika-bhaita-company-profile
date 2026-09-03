import { cache } from 'react'

import { isProduction } from './env'
import { normalizeDocument, normalizeMedia } from './media'
import { getPayloadClient } from './payload'
import type {
  CertificationContent,
  ClientContent,
  CompanyContent,
  FooterContent,
  HomeContent,
  NavigationContent,
  ProjectCategoryContent,
  ProjectContent,
  SeoContent,
  ServiceContent,
  SiteContent
} from './types'

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null
}

function record(value: unknown): UnknownRecord {
  return isRecord(value) ? value : {}
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function numberValue(value: unknown): number | undefined {
  return typeof value === 'number' ? value : undefined
}

function booleanValue(value: unknown, fallback = false): boolean {
  return typeof value === 'boolean' ? value : fallback
}

function filled(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

function relationTitle(value: unknown): string | undefined {
  return isRecord(value) && typeof value.name === 'string' ? value.name : undefined
}

function relationSlug(value: unknown): string | undefined {
  return isRecord(value) && typeof value.slug === 'string' ? value.slug : undefined
}

const PAYLOAD_LOCALE = 'id-ID' as const

function fallbackCompany(): CompanyContent {
  return {
    description:
      'Informasi perusahaan ditampilkan berdasarkan data resmi yang telah dipublikasikan.',
    name: 'PT Kartika Bhaita',
    shortName: 'Kartika Bhaita',
    socialLinks: [],
    whatsappEnabled: false
  }
}

function fallbackHome(): HomeContent {
  return {
    about: {
      body:
        'Profil perusahaan dan kapabilitas ditampilkan berdasarkan informasi resmi yang telah diverifikasi.',
      eyebrow: 'Profil perusahaan',
      title:
        'Fondasi kuat untuk pekerjaan yang dapat dipertanggungjawabkan'
    },
    contact: {
      ctaLabel: 'Hubungi perusahaan',
      ctaUrl: '/contact',
      description:
        'Hubungi perusahaan melalui email atau WhatsApp untuk diskusi proyek dan kebutuhan teknis.',
      eyebrow: 'Konsultasi & Tender Resmi',
      title:
        'Mari Wujudkan Infrastruktur Masa Depan'
    },
    hero: {
      description:
        'Solusi konstruksi dan engineering untuk pekerjaan yang menuntut koordinasi, ketelitian, dan akuntabilitas.',
      eyebrow: 'Konstruksi dan engineering',
      primaryCtaLabel: 'Lihat proyek',
      primaryCtaUrl: '#projects',
      secondaryCtaLabel: 'Hubungi perusahaan',
      secondaryCtaUrl: '#contact',
      title:
        'Membangun dengan disiplin teknis'
    },
    statistics: []
  }
}

function fallbackNavigation(): NavigationContent {
  return {
    ctaLabel: 'Hubungi kami',
    ctaUrl: '/contact',
    items: [
      { label: 'Tentang', newTab: false, url: '#about' },
      {
        label: 'Layanan',
        newTab: false,
        url: '/services'
      },
      {
        label: 'Proyek',
        newTab: false,
        url: '/projects'
      },
      {
        label: 'Kontak',
        newTab: false,
        url: '/contact'
      }
    ]
  }
}

function fallbackFooter(): FooterContent {
  return {
    description:
      'Informasi perusahaan, layanan, dan proyek yang telah disetujui untuk publikasi.',
    legalLinks: []
  }
}

function fallbackSeo(): SeoContent {
  return {
    description:
      'Website resmi PT Kartika Bhaita.',
    title: 'PT Kartika Bhaita'
  }
}

function mapCompany(doc: UnknownRecord): CompanyContent {
  const socialLinks = Array.isArray(doc.socialLinks)
    ? doc.socialLinks
        .filter(isRecord)
        .map((item) => ({
          label: text(item.label, text(item.platform, 'Link')),
          platform: text(item.platform, 'other'),
          url: text(item.url)
        }))
        .filter((item) => item.url)
    : []

  return {
    address: text(doc.address) || undefined,
    companyProfile: normalizeDocument(doc.companyProfileIndonesia),
    description: text(doc.description) || undefined,
    email: text(doc.email) || undefined,
    establishedYear: numberValue(doc.establishedYear),
    legalName: text(doc.legalName) || undefined,
    logo: normalizeMedia(doc.logo),
    name: text(doc.name, 'PT Kartika Bhaita'),
    phone: text(doc.phone) || undefined,
    shortName: text(doc.shortName, 'Kartika Bhaita'),
    socialLinks,
    whatsapp: text(doc.whatsapp) || undefined,
    whatsappEnabled: booleanValue(doc.whatsappEnabled, true),
    whatsappMessage: text(doc.whatsappMessage) || undefined,
    workingHours: text(doc.workingHours) || undefined
  }
}

function mapHome(doc: UnknownRecord): HomeContent {
  const fallback = fallbackHome()
  const hero = isRecord(doc.hero) ? doc.hero : {}
  const about = isRecord(doc.about) ? doc.about : {}
  const contact = isRecord(doc.contact) ? doc.contact : {}

  const statistics = Array.isArray(doc.statistics)
    ? doc.statistics
        .filter(isRecord)
        .map((item) => ({
          label: text(item.label),
          note: text(item.note) || undefined,
          value: text(item.value)
        }))
        .filter((item) => item.label && item.value)
    : []

  return {
    about: {
      body: text(about.body, fallback.about.body),
      eyebrow: text(about.eyebrow, fallback.about.eyebrow),
      image: normalizeMedia(about.image),
      title: text(about.title, fallback.about.title)
    },
    contact: {
      ctaLabel: filled(contact.ctaLabel, fallback.contact.ctaLabel),
      ctaUrl: filled(contact.ctaUrl, fallback.contact.ctaUrl),
      description: filled(contact.description, fallback.contact.description),
      eyebrow: filled(contact.eyebrow, fallback.contact.eyebrow),
      title: filled(contact.title, fallback.contact.title)
    },
    hero: {
      description: filled(hero.description, fallback.hero.description),
      eyebrow: filled(hero.eyebrow, fallback.hero.eyebrow),
      image: normalizeMedia(hero.image),
      primaryCtaLabel: filled(hero.primaryCtaLabel, fallback.hero.primaryCtaLabel),
      primaryCtaUrl: filled(hero.primaryCtaUrl, fallback.hero.primaryCtaUrl),
      secondaryCtaLabel: filled(hero.secondaryCtaLabel, fallback.hero.secondaryCtaLabel),
      secondaryCtaUrl: filled(hero.secondaryCtaUrl, fallback.hero.secondaryCtaUrl),
      title: filled(hero.title, fallback.hero.title)
    },
    statistics
  }
}

function mapService(doc: UnknownRecord): ServiceContent | null {
  if (
    (typeof doc.id !== 'string' && typeof doc.id !== 'number') ||
    typeof doc.slug !== 'string' ||
    typeof doc.title !== 'string'
  ) {
    return null
  }

  const seo = isRecord(doc.seo) ? doc.seo : {}

  return {
    body: text(doc.body),
    coverImage: normalizeMedia(doc.coverImage),
    featured: booleanValue(doc.featured),
    id: doc.id,
    seo: {
      description: text(seo.description) || undefined,
      image: normalizeMedia(seo.image),
      title: text(seo.title) || undefined
    },
    slug: doc.slug,
    summary: text(doc.summary),
    title: doc.title
  }
}

function mapProject(doc: UnknownRecord): ProjectContent | null {
  if (
    (typeof doc.id !== 'string' && typeof doc.id !== 'number') ||
    typeof doc.slug !== 'string' ||
    typeof doc.title !== 'string'
  ) {
    return null
  }

  const seo = isRecord(doc.seo) ? doc.seo : {}
  const gallery = Array.isArray(doc.gallery)
    ? doc.gallery
        .filter(isRecord)
        .map((item) => {
          const image = normalizeMedia(item.image)

          return image
            ? {
                caption: text(item.caption) || undefined,
                image
              }
            : null
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)
    : []

  return {
    category: relationTitle(doc.category),
    categorySlug: relationSlug(doc.category),
    client: text(doc.client) || undefined,
    completionYear: numberValue(doc.completionYear),
    description: text(doc.description),
    featured: booleanValue(doc.featured),
    gallery,
    heroImage: normalizeMedia(doc.heroImage),
    id: doc.id,
    location: text(doc.location) || undefined,
    projectStatus: text(doc.projectStatus) || undefined,
    scopeOfWork: text(doc.scopeOfWork) || undefined,
    seo: {
      description: text(seo.description) || undefined,
      image: normalizeMedia(seo.image),
      title: text(seo.title) || undefined
    },
    slug: doc.slug,
    summary: text(doc.summary),
    technicalSpecifications: text(doc.technicalSpecifications) || undefined,
    thumbnail: normalizeMedia(doc.thumbnail),
    title: doc.title
  }
}

function mapCertification(doc: UnknownRecord): CertificationContent | null {
  if (
    (typeof doc.id !== 'string' && typeof doc.id !== 'number') ||
    typeof doc.name !== 'string' ||
    typeof doc.issuer !== 'string'
  ) {
    return null
  }

  return {
    certificateNumber: text(doc.certificateNumber) || undefined,
    document: normalizeDocument(doc.document),
    expiresAt: text(doc.expiresAt) || undefined,
    id: doc.id,
    image: normalizeMedia(doc.image),
    issuedAt: text(doc.issuedAt) || undefined,
    issuer: doc.issuer,
    name: doc.name,
    verificationUrl: text(doc.verificationUrl) || undefined
  }
}

function mapProjectCategory(doc: UnknownRecord): ProjectCategoryContent | null {
  if (
    (typeof doc.id !== 'string' && typeof doc.id !== 'number') ||
    typeof doc.name !== 'string' ||
    typeof doc.slug !== 'string'
  ) {
    return null
  }

  return {
    id: doc.id,
    name: doc.name,
    slug: doc.slug
  }
}

function mapClient(doc: UnknownRecord): ClientContent | null {
  if (
    (typeof doc.id !== 'string' && typeof doc.id !== 'number') ||
    typeof doc.name !== 'string'
  ) {
    return null
  }

  return {
    id: doc.id,
    logo: normalizeMedia(doc.logo),
    name: doc.name,
    website: text(doc.website) || undefined
  }
}

async function loadSiteContent(): Promise<SiteContent> {
  const payload = await getPayloadClient()

  if (!payload) {
    return {
      certifications: [],
      clients: [],
      company: fallbackCompany(),
      footer: fallbackFooter(),
      home: fallbackHome(),
      navigation: fallbackNavigation(),
      projectCategories: [],
      projects: [],
      seo: fallbackSeo(),
      services: []
    }
  }

  try {
    const [
      companyResult,
      homeResult,
      navigationResult,
      footerResult,
      seoResult,
      servicesResult,
      projectCategoriesResult,
      projectsResult,
      certificationsResult,
      clientsResult
    ] = await Promise.all([
      payload.findGlobal({
        depth: 2,
        draft: false,
        fallbackLocale: false,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        slug: 'company'
      }),
      payload.findGlobal({
        depth: 2,
        draft: false,
        fallbackLocale: false,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        slug: 'homepage'
      }),
      payload.findGlobal({
        depth: 1,
        draft: false,
        fallbackLocale: false,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        slug: 'navigation'
      }),
      payload.findGlobal({
        depth: 1,
        draft: false,
        fallbackLocale: false,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        slug: 'footer'
      }),
      payload.findGlobal({
        depth: 2,
        draft: false,
        fallbackLocale: false,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        slug: 'seo-defaults'
      }),
      payload.find({
        collection: 'services',
        depth: 2,
        draft: false,
        fallbackLocale: false,
        limit: 100,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        sort: 'sortOrder',
        where: {
          active: {
            equals: true
          }
        }
      }),
      payload.find({
        collection: 'project-categories',
        depth: 0,
        draft: false,
        fallbackLocale: false,
        limit: 100,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        sort: 'sortOrder'
      }),
      payload.find({
        collection: 'projects',
        depth: 2,
        draft: false,
        fallbackLocale: false,
        limit: 100,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        sort: 'sortOrder'
      }),
      payload.find({
        collection: 'certifications',
        depth: 2,
        draft: false,
        fallbackLocale: false,
        limit: 100,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        sort: 'sortOrder',
        where: {
          active: {
            equals: true
          }
        }
      }),
      payload.find({
        collection: 'clients',
        depth: 2,
        draft: false,
        fallbackLocale: false,
        limit: 100,
        locale: PAYLOAD_LOCALE,
        overrideAccess: false,
        sort: 'sortOrder',
        where: {
          active: {
            equals: true
          }
        }
      })
    ])

    const services = servicesResult.docs
      .map((doc) => mapService(record(doc)))
      .filter((doc): doc is ServiceContent => doc !== null)
    const projectCategories = projectCategoriesResult.docs
      .map((doc) => mapProjectCategory(record(doc)))
      .filter((doc): doc is ProjectCategoryContent => doc !== null)
    const projects = projectsResult.docs
      .map((doc) => mapProject(record(doc)))
      .filter((doc): doc is ProjectContent => doc !== null)
    const certifications = certificationsResult.docs
      .map((doc) => mapCertification(record(doc)))
      .filter((doc): doc is CertificationContent => doc !== null)
    const clients = clientsResult.docs
      .map((doc) => mapClient(record(doc)))
      .filter((doc): doc is ClientContent => doc !== null)

    const navigationDoc = record(navigationResult)
    const navigationItems = Array.isArray(navigationDoc.items)
      ? navigationDoc.items
          .filter(isRecord)
          .map((item) => ({
            label: text(item.label),
            newTab: booleanValue(item.newTab),
            url: text(item.url)
          }))
          .filter((item) => item.label && item.url)
      : []

    const footerDoc = record(footerResult)
    const legalLinks = Array.isArray(footerDoc.legalLinks)
      ? footerDoc.legalLinks
          .filter(isRecord)
          .map((item) => ({
            label: text(item.label),
            url: text(item.url)
          }))
          .filter((item) => item.label && item.url)
      : []

    const seoDoc = record(seoResult)

    return {
      certifications,
      clients,
      company: mapCompany(record(companyResult)),
      footer: {
        description: text(footerDoc.description, fallbackFooter().description),
        legalLinks
      },
      home: mapHome(record(homeResult)),
      navigation: {
        ctaLabel: text(
          navigationDoc.ctaLabel,
          fallbackNavigation().ctaLabel,
        ),
        ctaUrl: text(navigationDoc.ctaUrl, fallbackNavigation().ctaUrl),
        items: navigationItems.length ? navigationItems : fallbackNavigation().items
      },
      projectCategories,
      projects,
      seo: {
        description: text(seoDoc.description, fallbackSeo().description),
        image: normalizeMedia(seoDoc.image),
        title: text(seoDoc.title, fallbackSeo().title)
      },
      services
    }
  } catch (error) {
    console.error('CMS content query failed:', error)

    if (isProduction) {
      throw error
    }

    return {
      certifications: [],
      clients: [],
      company: fallbackCompany(),
      footer: fallbackFooter(),
      home: fallbackHome(),
      navigation: fallbackNavigation(),
      projectCategories: [],
      projects: [],
      seo: fallbackSeo(),
      services: []
    }
  }
}

export const getSiteContent = cache(loadSiteContent)

export async function getServiceBySlug(
  slug: string,
): Promise<ServiceContent | null> {
  const content = await getSiteContent()
  return content.services.find((service) => service.slug === slug) || null
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectContent | null> {
  const content = await getSiteContent()
  return content.projects.find((project) => project.slug === slug) || null
}
