import type { DocumentAsset, MediaAsset } from './types'

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null
}

export function normalizeMedia(value: unknown): MediaAsset | null {
  if (!isRecord(value) || typeof value.url !== 'string' || !value.url) {
    return null
  }

  const alt =
    typeof value.alt === 'string'
      ? value.alt
      : typeof value.filename === 'string'
        ? value.filename
        : ''

  const sizes = isRecord(value.sizes)
    ? Object.values(value.sizes)
        .filter(isRecord)
        .map((size) => ({
          url: typeof size.url === 'string' ? size.url : '',
          width: typeof size.width === 'number' ? size.width : 0
        }))
        .filter((size) => size.url && size.width > 0)
        .sort((a, b) => a.width - b.width)
    : []

  return {
    alt,
    height: typeof value.height === 'number' ? value.height : undefined,
    id:
      typeof value.id === 'string' || typeof value.id === 'number'
        ? value.id
        : undefined,
    url: value.url,
    variants: sizes.length ? sizes : undefined,
    width: typeof value.width === 'number' ? value.width : undefined
  }
}

export function normalizeDocument(value: unknown): DocumentAsset | null {
  if (!isRecord(value) || typeof value.url !== 'string' || !value.url) {
    return null
  }

  return {
    filename: typeof value.filename === 'string' ? value.filename : undefined,
    id:
      typeof value.id === 'string' || typeof value.id === 'number'
        ? value.id
        : undefined,
    title: typeof value.title === 'string' ? value.title : undefined,
    url: value.url
  }
}

export function imageVariantURL(source: string, width: number, quality = 82): string {
  const resizeBase = process.env.NEXT_PUBLIC_CLOUDFLARE_IMAGE_BASE_URL?.replace(/\/$/, '')

  if (!resizeBase) {
    return source
  }

  const absoluteSource = source.startsWith('http')
    ? source
    : `${(process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '')}${source}`

  if (!absoluteSource.startsWith('http')) {
    return source
  }

  return `${resizeBase}/cdn-cgi/image/width=${width},quality=${quality},format=auto/${absoluteSource}`
}
