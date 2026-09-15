'use client'

import { useEffect, useId, useState } from 'react'

import { messages } from '@/lib/messages'
import { localizeCMSLink, localizedPath } from '@/lib/paths'
import type {
  CompanyContent,
  NavigationContent
} from '@/lib/types'

type Props = {
  company: CompanyContent
  navigation: NavigationContent
}

export function Header({ company, navigation }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuId = useId()
  const t = messages.common

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const homeURL = localizedPath('home')

  const isWideLogo = Boolean(
    company.logo?.width &&
      company.logo?.height &&
      company.logo.width / company.logo.height > 1.8
  )

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ' site-header--transparent'}`}>
      <div className="shell site-header__bar">
        <a className="brand" href={homeURL} aria-label={`${company.name} — ${t.home}`}>
          {company.logo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              alt={company.logo.alt || company.name}
              className={`brand__logo${isWideLogo ? ' brand__logo--full' : ''}`}
              height={company.logo.height}
              src={company.logo.url}
              width={company.logo.width}
            />
          ) : (
            <span className="brand__mark" aria-hidden="true">
              KB
            </span>
          )}
          {!isWideLogo && <span className="brand__name">{company.shortName}</span>}
        </a>

        <nav className="desktop-nav" aria-label={t.primaryNavigation}>
          {navigation.items.map((item) => (
            <a
              className="desktop-nav__link"
              href={localizeCMSLink(item.url)}
              key={`${item.label}-${item.url}`}
              rel={item.newTab ? 'noreferrer' : undefined}
              target={item.newTab ? '_blank' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            aria-controls={menuId}
            aria-expanded={open}
            aria-label={open ? t.closeNavigation : t.openNavigation}
            className="menu-button"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        aria-hidden={!open}
        className={`mobile-nav${open ? ' mobile-nav--open' : ''}`}
        id={menuId}
      >
        <div className="shell mobile-nav__inner">
          {navigation.items.map((item, index) => (
            <a
              className="mobile-nav__link"
              href={localizeCMSLink(item.url)}
              key={`${item.label}-${item.url}`}
              onClick={() => setOpen(false)}
              rel={item.newTab ? 'noreferrer' : undefined}
              tabIndex={open ? 0 : -1}
              target={item.newTab ? '_blank' : undefined}
            >
              {item.label}
              <span>{String(index + 1).padStart(2, '0')}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
