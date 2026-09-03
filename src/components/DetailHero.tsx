import type { MediaAsset } from '@/lib/types'

import { ResponsiveImage } from './ResponsiveImage'

type Props = {
  backHref: string
  backLabel: string
  description: string
  eyebrow: string
  image?: MediaAsset | null
  title: string
}

export function DetailHero({
  backHref,
  backLabel,
  description,
  eyebrow,
  image,
  title
}: Props) {
  return (
    <section className="detail-hero">
      {image ? (
        <ResponsiveImage
          asset={image}
          className="detail-hero__image"
          eager
          sizes="100vw"
        />
      ) : null}
      <div className="detail-hero__overlay" />
      <div className="shell detail-hero__content">
        <a className="breadcrumb" href={backHref}>
          ← {backLabel}
        </a>
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}
