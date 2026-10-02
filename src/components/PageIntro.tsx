type Props = {
  description?: string
  eyebrow: string
  title: string
}

export function PageIntro({ description, eyebrow, title }: Props) {
  return (
    <section className="bg-brand-frost border-b border-brand-light py-10 md:py-14">
      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
          <div className="max-w-xl">
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-brand-deep mb-2">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-[2.6rem] font-bold text-brand-dark leading-tight tracking-tight">
              {title}
            </h1>
          </div>

          {description ? (
            <div className="max-w-md lg:max-w-lg md:pb-1">
              <p className="text-brand-dark/70 text-sm md:text-base leading-relaxed">
                {description}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
