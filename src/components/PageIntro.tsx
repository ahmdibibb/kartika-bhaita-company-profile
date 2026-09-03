type Props = {
  description: string
  eyebrow: string
  title: string
}

export function PageIntro({ description, eyebrow, title }: Props) {
  return (
    <section className="page-intro">
      <div className="page-intro__grid" aria-hidden="true" />
      <div className="shell page-intro__content">
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}
