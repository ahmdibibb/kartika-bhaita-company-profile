'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronDown, Phone } from 'lucide-react'

import { messages } from '@/lib/messages'
import { localizeCMSLink, localizedPath } from '@/lib/paths'
import type { CompanyContent, NavigationContent } from '@/lib/types'
import { cn } from '@/lib/utils'

type Props = {
  company: CompanyContent
  navigation: NavigationContent
}

function subscribeLocale(callback: () => void) {
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}

function getLocaleSnapshot(): 'id' | 'en' {
  if (typeof window === 'undefined') return 'id'
  const saved = localStorage.getItem('kb-locale')
  return saved === 'en' || saved === 'id' ? saved : 'id'
}

function getLocaleServerSnapshot(): 'id' | 'en' {
  return 'id'
}

export function Header({ company, navigation }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const locale = useSyncExternalStore(subscribeLocale, getLocaleSnapshot, getLocaleServerSnapshot)
  const menuId = useId()
  const pathname = usePathname()
  const t = messages.common

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function setLocale(newLocale: 'id' | 'en') {
    if (newLocale === locale) return
    localStorage.setItem('kb-locale', newLocale)
    window.location.reload()
  }

  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        setDropdownOpen(null)
      }
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  // Close dropdown on Escape (desktop)
  useEffect(() => {
    if (!dropdownOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(null)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [dropdownOpen])

  function handleDropdownEnter(label: string) {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
      dropdownTimeoutRef.current = null
    }
    setDropdownOpen(label)
  }

  function handleDropdownLeave() {
    dropdownTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(null)
    }, 150)
  }

  const homeURL = localizedPath('home')

  const isWideLogo = Boolean(
    company.logo?.width &&
    company.logo?.height &&
    company.logo.width / company.logo.height > 1.8
  )

  return (
    <header
      className={cn(
        'sticky top-0 z-50 h-20 w-full transition-all duration-300 flex items-center',
        scrolled
          ? 'bg-brand-frost/95 backdrop-blur-md shadow-xs'
          : 'bg-transparent'
      )}
    >
      <div className="shell flex items-center justify-between">
        {/* Brand logo area */}
        <a
          aria-label={`${company.name} — ${t.home}`}
          className="flex items-center gap-3 text-brand-dark group"
          href={homeURL}
        >
          {company.logo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              alt={company.logo.alt || company.name}
              className={cn(
                'h-10 sm:h-11 md:h-13 w-auto object-contain transition-all duration-200',
                isWideLogo && 'max-w-[200px] sm:max-w-[225px] md:max-w-[250px]'
              )}
              height={company.logo.height}
              src={company.logo.url}
              width={company.logo.width}
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-lg bg-brand text-brand-deep text-base font-bold shadow-xs"
            >
              KB
            </span>
          )}
          {!isWideLogo && (
            <span className="font-bold tracking-tight text-brand-dark text-lg md:text-xl">
              {company.shortName}
            </span>
          )}
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label={t.primaryNavigation}
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {navigation.items.map((item) => {
            const targetUrl = localizeCMSLink(item.url)
            const isActive =
              targetUrl === '/'
                ? pathname === '/'
                : pathname?.startsWith(targetUrl)
            const hasChildren = item.children && item.children.length > 0

            if (hasChildren) {
              return (
                <div
                  className="relative"
                  key={`${item.label}-${item.url}`}
                  onMouseEnter={() => handleDropdownEnter(item.label)}
                  onMouseLeave={handleDropdownLeave}
                  ref={dropdownRef}
                >
                  <button
                    aria-expanded={dropdownOpen === item.label}
                    aria-haspopup="menu"
                    className={cn(
                      'text-sm font-medium tracking-wide transition-colors py-1 flex items-center gap-1 cursor-pointer',
                      isActive
                        ? 'text-brand-dark border-b-2 border-brand-deep font-semibold'
                        : 'text-brand-dark/80 hover:text-brand-dark'
                    )}
                    onClick={() =>
                      setDropdownOpen(
                        dropdownOpen === item.label ? null : item.label
                      )
                    }
                    type="button"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200 text-brand-dark/70',
                        dropdownOpen === item.label && 'rotate-180'
                      )}
                    />
                  </button>

                  {/* Dropdown panel */}
                  <div
                    className={cn(
                      'absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200',
                      dropdownOpen === item.label
                        ? 'opacity-100 visible translate-y-0'
                        : 'opacity-0 invisible -translate-y-1'
                    )}
                    role="menu"
                  >
                    <div className="bg-white rounded-lg shadow-lg border border-gravel/50 py-2 min-w-[220px]">
                      {item.children!.map((child) => {
                        const childUrl = localizeCMSLink(child.url)
                        const childBase = childUrl.split('#')[0]
                        const isChildActive =
                          childUrl === pathname ||
                          (childBase !== '/' && pathname?.startsWith(childBase) && !childUrl.includes('#')) ||
                          (childUrl.includes('#') && pathname === childBase)

                        return (
                          <a
                            aria-current={isChildActive ? 'page' : undefined}
                            className={cn(
                              'block px-4 py-2.5 text-sm transition-colors',
                              isChildActive
                                ? 'text-brand-deep bg-brand-frost font-semibold'
                                : 'text-steel hover:bg-limestone hover:text-brand-deep'
                            )}
                            href={childUrl}
                            key={child.url}
                            onClick={() => setDropdownOpen(null)}
                            role="menuitem"
                          >
                            {child.label}
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <a
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors py-1',
                  isActive
                    ? 'text-brand-dark border-b-2 border-brand-deep font-semibold'
                    : 'text-brand-dark/80 hover:text-brand-dark'
                )}
                href={targetUrl}
                key={`${item.label}-${item.url}`}
                rel={item.newTab ? 'noreferrer' : undefined}
                target={item.newTab ? '_blank' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Actions & Language Toggle */}
        <div className="flex items-center gap-4">
          {/* Desktop Phone Pill */}
          {company.phone ? (
            <a
              className="hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-white/95 border border-brand-dark/15 transition-all text-brand-dark group shadow-2xs"
              href={`tel:${company.phone.replace(/\s/g, '')}`}
            >
              <div className="w-6 h-6 rounded-full bg-brand-dark text-white flex items-center justify-center text-xs group-hover:scale-105 transition-transform">
                <Phone aria-hidden="true" className="w-3 h-3" />
              </div>
              <div className="text-left text-xs leading-tight pr-1">
                <span className="block text-[10px] text-brand-dark/60 uppercase tracking-wider font-medium">
                  Hubungi Kantor
                </span>
                <span className="font-semibold text-brand-dark tracking-wide">
                  {company.phone}
                </span>
              </div>
            </a>
          ) : null}

          {/* Desktop Language Toggle */}
          <div className="hidden md:flex items-center gap-1 text-xs font-semibold tracking-widest text-brand-dark">
            <button
              aria-label="Bahasa Indonesia"
              aria-pressed={locale === 'id'}
              className={cn(
                'px-2 py-1 rounded transition-colors cursor-pointer',
                locale === 'id'
                  ? 'text-brand-dark bg-brand-dark/10 font-bold'
                  : 'text-brand-dark/60 hover:text-brand-dark'
              )}
              onClick={() => setLocale('id')}
              type="button"
            >
              ID
            </button>
            <span className="text-brand-dark/30">/</span>
            <button
              aria-label="English"
              aria-pressed={locale === 'en'}
              className={cn(
                'px-2 py-1 rounded transition-colors cursor-pointer',
                locale === 'en'
                  ? 'text-brand-dark bg-brand-dark/10 font-bold'
                  : 'text-brand-dark/60 hover:text-brand-dark'
              )}
              onClick={() => setLocale('en')}
              type="button"
            >
              EN
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            aria-controls={menuId}
            aria-expanded={open}
            aria-label={open ? t.closeNavigation : t.openNavigation}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            <span
              className={cn(
                'block w-5 h-0.5 bg-brand-dark transition-transform duration-200',
                open && 'translate-y-2 rotate-45'
              )}
            />
            <span
              className={cn(
                'block w-5 h-0.5 bg-brand-dark transition-opacity duration-200',
                open && 'opacity-0'
              )}
            />
            <span
              className={cn(
                'block w-5 h-0.5 bg-brand-dark transition-transform duration-200',
                open && '-translate-y-2 -rotate-45'
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <nav
        aria-hidden={!open}
        className={cn(
          'fixed inset-0 top-20 bg-brand-deep z-40 transition-transform duration-300 md:hidden overflow-y-auto px-6 py-8 flex flex-col justify-between',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
        id={menuId}
      >
        <div className="flex flex-col gap-2">
          {navigation.items.map((item, index) => {
            const targetUrl = localizeCMSLink(item.url)
            const isActive =
              targetUrl === '/'
                ? pathname === '/'
                : pathname?.startsWith(targetUrl)
            const hasChildren = item.children && item.children.length > 0

            return (
              <div key={`${item.label}-${item.url}`}>
                {/* Parent item */}
                <a
                  className={cn(
                    'flex items-center justify-between text-lg py-2 border-b border-white/10 font-medium transition-colors',
                    isActive
                      ? 'text-white font-semibold border-brand'
                      : 'text-white/80 hover:text-white'
                  )}
                  href={targetUrl}
                  onClick={() => setOpen(false)}
                  rel={item.newTab ? 'noreferrer' : undefined}
                  tabIndex={open ? 0 : -1}
                  target={item.newTab ? '_blank' : undefined}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-mono text-brand">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>

                {/* Sub-items (indented) */}
                {hasChildren ? (
                  <div className="pl-4 border-l border-white/10 ml-2 mt-1 mb-2">
                    {item.children!.map((child) => {
                      const childUrl = localizeCMSLink(child.url)
                      const childBase = childUrl.split('#')[0]
                      const isChildActive =
                        childUrl === pathname ||
                        (childBase !== '/' && pathname?.startsWith(childBase) && !childUrl.includes('#')) ||
                        (childUrl.includes('#') && pathname === childBase)

                      return (
                        <a
                          className={cn(
                            'block py-2 text-sm transition-colors',
                            isChildActive
                              ? 'text-white font-semibold'
                              : 'text-white/60 hover:text-white'
                          )}
                          href={childUrl}
                          key={child.url}
                          onClick={() => setOpen(false)}
                          tabIndex={open ? 0 : -1}
                        >
                          {child.label}
                        </a>
                      )
                    })}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>

        {/* Mobile Language Toggle */}
        <div className="pt-8 border-t border-white/10 flex items-center gap-3">
          <span className="text-xs text-white/50 uppercase tracking-wider">Bahasa:</span>
          <button
            aria-label="Bahasa Indonesia"
            aria-pressed={locale === 'id'}
            className={cn(
              'px-3 py-1.5 rounded text-xs font-semibold tracking-wider transition-colors cursor-pointer',
              locale === 'id'
                ? 'bg-brand text-steel font-bold'
                : 'text-white/70 bg-white/10 hover:text-white'
            )}
            onClick={() => setLocale('id')}
            type="button"
          >
            ID
          </button>
          <button
            aria-label="English"
            aria-pressed={locale === 'en'}
            className={cn(
              'px-3 py-1.5 rounded text-xs font-semibold tracking-wider transition-colors cursor-pointer',
              locale === 'en'
                ? 'bg-brand text-steel font-bold'
                : 'text-white/70 bg-white/10 hover:text-white'
            )}
            onClick={() => setLocale('en')}
            type="button"
          >
            EN
          </button>
        </div>
      </nav>
    </header>
  )
}

