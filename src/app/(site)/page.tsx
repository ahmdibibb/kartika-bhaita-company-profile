import { ProjectCard } from '@/components/ProjectCard'
import { ResponsiveImage } from '@/components/ResponsiveImage'
import { SectionHeading } from '@/components/SectionHeading'
import { ServiceCard } from '@/components/ServiceCard'
import { getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { localizeCMSLink, localizedPath, safePublicURL } from '@/lib/paths'
import { createWhatsAppURL } from '@/lib/whatsapp'

export const revalidate = 300

export default async function HomePage() {
  const content = await getSiteContent()
  const t = messages

  const featuredServices = [
    ...content.services.filter((service) => service.featured),
    ...content.services.filter((service) => !service.featured)
  ].slice(0, 3)

  const featuredProjects = [
    ...content.projects.filter((project) => project.featured),
    ...content.projects.filter((project) => !project.featured)
  ].slice(0, 3)

  return (
    <>
      <section className="hero" id="home">
        {content.home.hero.image ? (
          <ResponsiveImage
            asset={content.home.hero.image}
            className="hero__image"
            eager
            sizes="100vw"
          />
        ) : null}
        <div className="hero__overlay" />
        <div className="hero__datum" aria-hidden="true">
          <span>{content.company.name}</span>
          <span>
            {content.company.establishedYear
              ? `${t.common.since} ${content.company.establishedYear}`
              : t.common.qualityLine}
          </span>
        </div>

        <div className="shell hero__content">
          <p className="hero__eyebrow">{content.home.hero.eyebrow}</p>
          <h1>{content.home.hero.title}</h1>
          <p className="hero__description">{content.home.hero.description}</p>
          <div className="hero__actions">
            <a
              className="button button--primary"
              href={localizeCMSLink(content.home.hero.primaryCtaUrl)}
            >
              {content.home.hero.primaryCtaLabel}
            </a>
            <a
              className="button button--ghost"
              href={localizeCMSLink(content.home.hero.secondaryCtaUrl)}
            >
              {content.home.hero.secondaryCtaLabel}
            </a>
          </div>
          <p className="hero__company">{content.company.name}</p>
        </div>

        {content.home.statistics.length ? (
          <div className="shell hero__stats">
            {content.home.statistics.map((stat, index) => (
              <div className="hero-stat" key={`${stat.label}-${stat.value}`}>
                <span className="hero-stat__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                {stat.note ? <small>{stat.note}</small> : null}
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <section className="section section--light" id="about">
        <div className="shell about-grid">
          <div className="about-grid__copy">
            <SectionHeading
              description={content.home.about.body}
              eyebrow={content.home.about.eyebrow}
              title={content.home.about.title}
            />

            {content.company.companyProfile ? (
              <a
                className="button button--dark"
                href={content.company.companyProfile.url}
                rel="noreferrer"
                target="_blank"
              >
                {t.common.downloadProfile}
              </a>
            ) : null}

            <div className="material-note" aria-hidden="true">
              <span>KB</span>
              <p>{t.common.qualityLine}</p>
            </div>
          </div>

          <div className="about-grid__media">
            {content.home.about.image ? (
              <ResponsiveImage
                asset={content.home.about.image}
                className="about-grid__image"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ) : (
              <div className="about-blueprint" aria-hidden="true">
                <span className="about-blueprint__label">{t.common.technicalStudy}</span>
                <span className="about-blueprint__beam" />
                <span className="about-blueprint__column" />
                <span className="about-blueprint__measure">{t.common.drawingReference}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--steel" id="services">
        <div className="shell">
          <div className="section-intro-row">
            <SectionHeading
              description={t.home.servicesDescription}
              eyebrow={t.home.servicesEyebrow}
              light
              title={t.home.servicesTitle}
            />
            <a className="text-link text-link--light" href={localizedPath('services')}>
              {t.common.viewAll} <span aria-hidden="true">→</span>
            </a>
          </div>

          {featuredServices.length ? (
            <div className="service-grid">
              {featuredServices.map((service, index) => (
                <ServiceCard
                  index={index}
                  key={service.id}
                  service={service}
                  viewLabel={t.common.viewDetail}
                />
              ))}
            </div>
          ) : (
            <div className="verified-empty verified-empty--dark">
              <span>{t.common.capabilitiesLabel} / {t.common.updateLabel}</span>
              <p>Tambahkan layanan melalui panel admin.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section--white" id="projects">
        <div className="shell">
          <div className="section-intro-row">
            <SectionHeading
              description={t.home.projectsDescription}
              eyebrow={t.home.projectsEyebrow}
              title={t.home.projectsTitle}
            />
            <a className="text-link" href={localizedPath('projects')}>
              {t.common.viewAll} <span aria-hidden="true">→</span>
            </a>
          </div>

          {featuredProjects.length ? (
            <div className="project-grid">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewLabel={t.common.viewDetail}
                />
              ))}
            </div>
          ) : (
            <div className="verified-empty">
              <span>{t.common.portfolioLabel} / {t.common.updateLabel}</span>
              <p>{t.home.noProjects}</p>
            </div>
          )}
        </div>
      </section>

      {content.certifications.length ? (
        <section className="section section--light" id="certifications">
          <div className="shell">
            <SectionHeading
              centered
              eyebrow={t.home.certificationsEyebrow}
              title={t.home.certificationsTitle}
            />
            <div className="certification-grid">
              {content.certifications.map((certification) => {
                const evidenceURL =
                  safePublicURL(certification.verificationUrl) ||
                  safePublicURL(certification.document?.url)

                return (
                  <article className="certification-card" key={certification.id}>
                    {certification.image ? (
                      <ResponsiveImage
                        asset={certification.image}
                        className="certification-card__image"
                        sizes="96px"
                      />
                    ) : (
                      <span className="certification-card__seal" aria-hidden="true">
                        ✓
                      </span>
                    )}
                    <div>
                      <h3>{certification.name}</h3>
                      <p>{certification.issuer}</p>
                      {evidenceURL ? (
                        <a
                          className="text-link"
                          href={evidenceURL}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {certification.verificationUrl
                            ? 'Verifikasi'
                            : 'Lihat dokumen'}{' '}
                          <span aria-hidden="true">→</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      {content.clients.length ? (
        <section className="section section--trust">
          <div className="shell">
            <SectionHeading
              centered
              eyebrow={t.home.clientsEyebrow}
              title={t.home.clientsTitle}
            />
            <div className="client-grid">
              {content.clients.map((client) => {
                const inner = client.logo ? (
                  <ResponsiveImage
                    asset={client.logo}
                    className="client-grid__logo"
                    sizes="180px"
                  />
                ) : (
                  <span>{client.name}</span>
                )

                const website = safePublicURL(client.website)

                return website ? (
                  <a href={website} key={client.id} rel="noreferrer" target="_blank">
                    {inner}
                  </a>
                ) : (
                  <div key={client.id}>{inner}</div>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section section--contact" id="contact">
        <div className="shell">
          <div className="contact-centered">
            <SectionHeading
              centered
              description={content.home.contact.description}
              eyebrow={content.home.contact.eyebrow}
              light
              title={content.home.contact.title}
            />

            <dl className="contact-details contact-details--centered">
              {content.company.email ? (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${content.company.email}`}>{content.company.email}</a>
                  </dd>
                </div>
              ) : null}
              {content.company.phone ? (
                <div>
                  <dt>Telepon</dt>
                  <dd>
                    <a href={`tel:${content.company.phone.replace(/\s/g, '')}`}>
                      {content.company.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {content.company.address ? (
                <div>
                  <dt>Alamat</dt>
                  <dd>{content.company.address}</dd>
                </div>
              ) : null}
            </dl>

            {content.company.whatsappEnabled && content.company.whatsapp ? (
              <a
                className="button button--whatsapp"
                href={createWhatsAppURL(
                  content.company.whatsapp,
                  content.company.whatsappMessage,
                )}
                rel="noreferrer"
                target="_blank"
              >
                {t.common.whatsapp}
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  )
}
