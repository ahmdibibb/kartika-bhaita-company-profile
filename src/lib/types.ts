export type MediaAsset = {
  alt: string
  height?: number
  id?: number | string
  url: string
  variants?: Array<{
    url: string
    width: number
  }>
  width?: number
}

export type DocumentAsset = {
  filename?: string
  id?: number | string
  title?: string
  url: string
}

export type CompanyContent = {
  address?: string
  companyProfile?: DocumentAsset | null
  description?: string
  email?: string
  establishedYear?: number
  legalName?: string
  logo?: MediaAsset | null
  name: string
  phone?: string
  shortName: string
  socialLinks: Array<{
    label: string
    platform: string
    url: string
  }>
  whatsapp?: string
  whatsappEnabled: boolean
  whatsappMessage?: string
  workingHours?: string
}

export type HomeContent = {
  about: {
    body: string
    eyebrow: string
    image?: MediaAsset | null
    title: string
  }
  contact: {
    ctaLabel: string
    ctaUrl: string
    description: string
    eyebrow: string
    title: string
  }
  hero: {
    description: string
    eyebrow: string
    image?: MediaAsset | null
    primaryCtaLabel: string
    primaryCtaUrl: string
    secondaryCtaLabel: string
    secondaryCtaUrl: string
    title: string
  }
  statistics: Array<{
    label: string
    note?: string
    value: string
  }>
}

export type AboutContent = {
  historyBody?: string
  historyEyebrow?: string
  historyTitle?: string
  missions: Array<{ point: string }>
  missionTitle: string
  values: Array<{ description: string; title: string }>
  valuesTitle?: string
  vision: string
  visionTitle: string
}

export type TeamMemberContent = {
  bio?: string
  id: number | string
  level: number
  name: string
  order: number
  photo?: MediaAsset | null
  position: string
}

export type ServiceContent = {
  body: string
  coverImage?: MediaAsset | null
  featured: boolean
  id: number | string
  seo?: {
    description?: string
    image?: MediaAsset | null
    title?: string
  }
  slug: string
  summary: string
  title: string
}

export type ProjectCategoryContent = {
  id: number | string
  name: string
  slug: string
}

export type ProjectContent = {
  category?: string
  categorySlug?: string
  client?: string
  completionYear?: number
  description: string
  featured: boolean
  gallery: Array<{
    caption?: string
    image: MediaAsset
  }>
  heroImage?: MediaAsset | null
  id: number | string
  location?: string
  projectStatus?: string
  scopeOfWork?: string
  seo?: {
    description?: string
    image?: MediaAsset | null
    title?: string
  }
  slug: string
  summary: string
  technicalSpecifications?: string
  thumbnail?: MediaAsset | null
  title: string
}

export type CertificationContent = {
  certificateNumber?: string
  document?: DocumentAsset | null
  expiresAt?: string
  id: number | string
  image?: MediaAsset | null
  issuedAt?: string
  issuer: string
  name: string
  verificationUrl?: string
}

export type AwardContent = {
  description?: string
  givenBy?: string
  id: number | string
  name: string
  photo?: MediaAsset | null
  year: number
}

export type ClientContent = {
  id: number | string
  logo?: MediaAsset | null
  name: string
  website?: string
}

export type NavigationContent = {
  ctaLabel: string
  ctaUrl: string
  items: Array<{
    children?: Array<{ label: string; url: string }>
    label: string
    newTab: boolean
    url: string
  }>
}

export type FooterContent = {
  description: string
  legalLinks: Array<{
    label: string
    url: string
  }>
}

export type SeoContent = {
  description: string
  image?: MediaAsset | null
  title: string
}

export type SiteContent = {
  about: AboutContent
  certifications: CertificationContent[]
  clients: ClientContent[]
  company: CompanyContent
  footer: FooterContent
  home: HomeContent
  navigation: NavigationContent
  projectCategories: ProjectCategoryContent[]
  projects: ProjectContent[]
  seo: SeoContent
  services: ServiceContent[]
  team: TeamMemberContent[]
}
