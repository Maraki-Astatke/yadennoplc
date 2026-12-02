import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icon.jsx'

const LANGUAGES = [
  { code: 'en', label: 'ENG', short: 'EN' },
  { code: 'am', label: 'AMH', short: 'AM' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, t, localePath, basePath } = useLanguage()

  // Adds a soft shadow once the page is scrolled (client only — safe for pre-rendering)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-[18px] font-semibold tracking-[-0.01em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-accent after:transition-transform after:duration-300 ${isActive
      ? 'text-primary after:scale-x-100'
      : 'text-primary/70 hover:text-primary after:scale-x-0 hover:after:scale-x-100'
    }`

  const mobileNavLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-lg font-semibold transition-colors duration-200 ${isActive
      ? 'bg-accent/10 text-primary'
      : 'text-primary hover:bg-primary/5'
    }`

  // Every link points to the page in the current language (/products or /am/products)
  const links = [
    { to: localePath('/'), label: t('nav_home'), isHome: true },
    { to: localePath('/products'), label: t('nav_products') },
    { to: localePath('/about'), label: t('nav_about') },
    { to: localePath('/contact'), label: t('nav_contact') },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${scrolled || mobileOpen ? 'border-primary/10 shadow-[0_8px_30px_rgba(19,45,70,.08)]' : 'border-primary/5'
        }`}
    >
      <nav className="mx-auto flex h-[72px] w-full items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-16 xl:px-24">
        <Link to={localePath('/')} className="flex shrink-0 items-center" onClick={() => setMobileOpen(false)}>
          <img src="/logo.webp" alt="Yadenno Plastics PLC" width="900" height="450" className="h-[82px] w-auto sm:h-[98px]" />
        </Link>

        {/* Center nav links (desktop) */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={navLinkClass} end={link.isHome}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right side controls */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+251961363636"
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-primary/80 transition-colors hover:text-accent-dark hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4 2xl:flex"
          >
            <Icon name="phone" className="h-4 w-4 text-accent-dark" />
            +251 961 36 36 36
          </a>

          {/* Language switch: real links, so Google can follow them to the other language */}
          <div className="flex items-center gap-1 rounded-full border border-primary/10 bg-surface-light p-1 font-mono text-xs font-bold text-primary">
            {LANGUAGES.map((l) => (
              <Link
                key={l.code}
                to={localePath(basePath, l.code)}
                hrefLang={l.code}
                lang={l.code}
                aria-current={lang === l.code ? 'true' : undefined}
                className={`rounded-full px-3 py-1.5 transition-colors ${lang === l.code ? 'bg-primary text-white shadow-sm' : 'text-primary/60 hover:text-primary'}`}
              >
                {l.short}
              </Link>
            ))}
          </div>

          <Link
            to={`${localePath('/contact')}#quote`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(19,45,70,.25)] transition hover:-translate-y-0.5 hover:bg-primary-light"
          >
            {t('nav_quote')}
            <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/10 text-primary lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        className={`overflow-hidden border-t border-primary/5 bg-white transition-all duration-300 lg:hidden ${mobileOpen ? 'max-h-[32rem]' : 'max-h-0 border-transparent'
          }`}
      >
        <div className="section-container flex flex-col gap-1 py-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.isHome}
              onClick={() => setMobileOpen(false)}
              className={mobileNavLinkClass}
            >
              {link.label}
              <Icon name="arrow" className="h-4 w-4 opacity-40" />
            </NavLink>
          ))}

          <Link
            to={`${localePath('/contact')}#quote`}
            onClick={() => setMobileOpen(false)}
            className="btn-accent mt-3 w-full"
          >
            {t('nav_quote')}
          </Link>

          <div className="mt-3 flex items-center justify-between border-t border-primary/5 pt-4">
            <a href="tel:+251961363636" className="flex items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/20 underline-offset-4 hover:text-accent-dark hover:decoration-accent">
              <Icon name="phone" className="h-4 w-4 text-accent-dark" />
              +251 961 36 36 36
            </a>
            <div className="flex gap-2">
              {LANGUAGES.map((l) => (
                <Link
                  key={l.code}
                  to={localePath(basePath, l.code)}
                  hrefLang={l.code}
                  lang={l.code}
                  onClick={() => setMobileOpen(false)}
                  aria-current={lang === l.code ? 'true' : undefined}
                  className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors duration-200 ${lang === l.code
                    ? 'border-primary bg-primary text-white'
                    : 'border-primary/20 text-primary'
                    }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
