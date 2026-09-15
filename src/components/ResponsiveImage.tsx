import type { CSSProperties } from 'react'

import { imageVariantURL } from '@/lib/media'
import type { MediaAsset } from '@/lib/types'

type Props = {
  asset: MediaAsset
  className?: string
  eager?: boolean
  sizes?: string
  style?: CSSProperties
  unoptimized?: boolean
}

const cloudflareWidths = [480, 768, 1024, 1440, 1920]

export function ResponsiveImage({
  asset,
  className,
  eager = false,
  sizes = '100vw',
  style,
  unoptimized = false
}: Props) {
  if (unoptimized) {
    return (
      <img
        alt={asset.alt}
        className={className}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        height={asset.height}
        loading={eager ? 'eager' : 'lazy'}
        src={asset.url}
        style={style}
        width={asset.width}
      />
    )
  }
  const cloudflareEnabled = Boolean(process.env.NEXT_PUBLIC_CLOUDFLARE_IMAGE_BASE_URL)
  const payloadVariants = asset.variants || []

  const srcSet = cloudflareEnabled
    ? cloudflareWidths
        .map((width) => `${imageVariantURL(asset.url, width)} ${width}w`)
        .join(', ')
    : payloadVariants.length
      ? payloadVariants.map((variant) => `${variant.url} ${variant.width}w`).join(', ')
      : undefined

  const fallbackVariant = payloadVariants.find((variant) => variant.width >= 1440)
    || payloadVariants.at(-1)

  const src = cloudflareEnabled
    ? imageVariantURL(asset.url, 1440)
    : fallbackVariant?.url || asset.url

  return (
    <img
      alt={asset.alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      height={asset.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={srcSet ? sizes : undefined}
      src={src}
      srcSet={srcSet}
      style={style}
      width={asset.width}
    />
  )
}
