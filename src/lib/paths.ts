export function localizedPath(
  page: 'about' | 'contact' | 'home' | 'projects' | 'services',
  slug?: string,
): string {
  if (page === 'home') {
    return '/'
  }

  const segment = {
    about: 'about',
    contact: 'contact',
    projects: 'projects',
    services: 'services'
  }[page]

  return slug ? `/${segment}/${slug}` : `/${segment}`
}

export function localizeCMSLink(url: string): string {
  if (!url) {
    return url
  }

  if (url === '#contact' || url === '#kontak') {
    return localizedPath('contact')
  }

  if (url === '#about' || url === '#tentang') {
    return localizedPath('about')
  }

  if (url.startsWith('#')) {
    return url
  }

  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('mailto:') ||
    url.startsWith('tel:')
  ) {
    return url
  }

  if (url === '/') {
    return localizedPath('home')
  }

  const normalized = url.startsWith('/') ? url : `/${url}`

  if (normalized === '/about' || normalized === '/tentang') {
    return localizedPath('about')
  }

  // Redirect old standalone pages to anchor sections within /about
  if (normalized === '/about/structure') {
    return '/about#struktur-organisasi'
  }

  if (normalized === '/certifications') {
    return '/about#sertifikasi'
  }

  if (normalized === '/awards') {
    return '/about#penghargaan'
  }

  if (normalized === '/projects' || normalized === '/proyek') {
    return localizedPath('projects')
  }

  if (normalized === '/services' || normalized === '/layanan') {
    return localizedPath('services')
  }

  if (normalized === '/contact' || normalized === '/kontak') {
    return localizedPath('contact')
  }

  return normalized
}

export function safePublicURL(value: string | undefined): string | null {
  if (!value) {
    return null
  }

  if (value.startsWith('/') && !value.startsWith('//')) {
    return value
  }

  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

export function absoluteURL(pathname: string): string {
  const siteURL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
  return `${siteURL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
}
