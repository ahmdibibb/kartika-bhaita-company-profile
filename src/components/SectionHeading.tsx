type Props = {
  centered?: boolean
  description?: string
  eyebrow: string
  light?: boolean
  title: string
}

export function SectionHeading({
  centered = false,
  description,
  eyebrow,
  light = false,
  title
}: Props) {
  return (
    <div className={`section-heading${centered ? ' section-heading--center' : ''}`}>
      <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </div>
  )
}
