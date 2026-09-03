import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'

interface FooterProps {
  logo: ReactNode
  brandName: string
  homeHref?: string
  socialLinks: Array<{
    icon: ReactNode
    href: string
    label: string
  }>
  mainLinks: Array<{
    href: string
    label: string
  }>
  legalLinks: Array<{
    href: string
    label: string
  }>
  copyright: {
    text: string
    license?: string
  }
}

export function Footer({
  logo,
  brandName,
  homeHref = '/',
  socialLinks,
  mainLinks,
  legalLinks,
  copyright
}: FooterProps) {
  return (
    <footer className="site-footer bg-black pb-6 pt-16 text-white lg:pb-8 lg:pt-24">
      <div className="mx-auto max-w-[var(--shell)] px-4 lg:px-8">
        <div className="md:flex md:items-start md:justify-between">
          <a
            aria-label={brandName}
            className="flex items-center gap-x-2"
            href={homeHref}
          >
            {logo}
            <span className="text-xl font-bold uppercase tracking-tight">{brandName}</span>
          </a>
          {socialLinks.length ? (
            <ul className="mt-6 flex list-none space-x-3 md:mt-0">
              {socialLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Button
                    asChild
                    className="h-10 w-10 rounded-full"
                    size="icon"
                    variant="secondary"
                  >
                    <a
                      aria-label={link.label}
                      href={link.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {link.icon}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="mt-6 border-t border-white/15 pt-6 md:mt-4 md:pt-8 lg:grid lg:grid-cols-10">
          <nav className="lg:col-[4/11] lg:mt-0">
            <ul className="-mx-2 -my-1 flex list-none flex-wrap lg:justify-end">
              {mainLinks.map((link) => (
                <li className="mx-2 my-1 shrink-0" key={`${link.label}-${link.href}`}>
                  <a
                    className="text-sm uppercase tracking-wide text-white/70 hover:text-[#6AB0DE] transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {legalLinks.length ? (
            <div className="mt-6 lg:col-[4/11] lg:mt-0">
              <ul className="-mx-3 -my-1 flex list-none flex-wrap lg:justify-end">
                {legalLinks.map((link) => (
                  <li className="mx-3 my-1 shrink-0" key={`${link.label}-${link.href}`}>
                    <a
                      className="text-sm text-white/40 hover:text-white/70 transition-colors"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-6 text-sm leading-6 whitespace-nowrap text-white/40 lg:col-[1/4] lg:row-[1/3] lg:mt-0">
            <div>{copyright.text}</div>
            {copyright.license ? <div>{copyright.license}</div> : null}
          </div>
        </div>
      </div>
    </footer>
  )
}
