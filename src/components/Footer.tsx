import { localizeCMSLink, localizedPath, safePublicURL } from '@/lib/paths'
import type {
  CompanyContent,
  FooterContent,
  NavigationContent
} from '@/lib/types'

type Props = {
  company: CompanyContent
  footer: FooterContent
  navigation: NavigationContent
}

export function Footer({ company, footer, navigation }: Props) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <section className="site-footer__brand">
          {company.logo ? (
            <img
              alt={company.logo.alt || company.name}
              className="site-footer__logo"
              src={company.logo.url}
            />
          ) : (
            <span className="brand__mark brand__mark--footer" aria-hidden="true">
              KB
            </span>
          )}
          <h2>{company.name}</h2>
          <p>{footer.description || company.description}</p>
          {company.socialLinks.length ? (
            <ul className="footer-social" aria-label="Media sosial">
              {company.socialLinks.map((item) => {
                const url = safePublicURL(item.url)

                return url ? (
                  <li key={`${item.platform}-${item.url}`}>
                    <a href={url} rel="noreferrer" target="_blank">
                      {item.label}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          ) : null}
        </section>

        <section>
          <h3>Navigasi</h3>
          <ul className="footer-list">
            <li>
              <a href={localizedPath('home')}>
                Beranda
              </a>
            </li>
            {navigation.items.map((item) => (
              <li key={`${item.label}-${item.url}`}>
                <a href={localizeCMSLink(item.url)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Kontak resmi</h3>
          <ul className="footer-list footer-list--contact">
            {company.address ? <li>{company.address}</li> : null}
            {company.email ? (
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            ) : null}
            {company.phone ? (
              <li>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
              </li>
            ) : null}
            {company.workingHours ? <li>{company.workingHours}</li> : null}
          </ul>
        </section>
      </div>

      <div className="shell site-footer__bottom">
        <p>
          © {new Date().getFullYear()} {company.name} | Developed by Ahmad Julaibib
        </p>
        <div className="footer-legal">
          {footer.legalLinks.map((item) => (
            <a href={localizeCMSLink(item.url)} key={`${item.label}-${item.url}`}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
