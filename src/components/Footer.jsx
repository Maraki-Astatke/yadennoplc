import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icon.jsx'

export default function Footer() {
  const { t, localePath } = useLanguage()
  const year = new Date().getFullYear()

  const pages = [
    { to: localePath('/'), label: t('nav_home') },
    { to: localePath('/products'), label: t('nav_products') },
    { to: localePath('/about'), label: t('nav_about') },
    { to: localePath('/contact'), label: t('nav_contact') },
  ]

  return (
    <footer className="relative overflow-hidden bg-primary-dark text-slate-300">
      <div className="bg-grid absolute inset-0 opacity-[.04]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-accent-light to-accent" aria-hidden="true" />

      <div className="section-container relative grid gap-10 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12 lg:pb-12 lg:pt-16">
        {/* Brand */}
        <div className="max-lg:text-center sm:col-span-2 lg:col-span-5">
          <img src="/bg-logo.webp" alt="Yadenno Plastics PLC" width="999" height="360" loading="lazy" className="h-20 w-auto object-contain object-left max-lg:mx-auto" />
          <p className="mt-4 max-w-sm max-lg:mx-auto text-base leading-relaxed text-slate-400">{t('footer_tagline')}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent-light">
            <Icon name="shield" className="h-4 w-4" />
            ES ISO 1452-1 &amp; 2
          </p>
          <div className="mt-5 flex gap-3 max-lg:justify-center">
            <a
              href="https://www.facebook.com/yadennopvc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yadenno on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              <Icon name="facebook" className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/251961363636"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              <Icon name="chat" className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Pages + working hours */}
        <div className="max-sm:text-center lg:col-span-3 lg:pt-8">
          <h4 className="mb-2 text-sm font-bold uppercase leading-6 tracking-wider text-white">{t('footer_quick_links')}</h4>
          <ul className="space-y-2.5 text-base leading-6">
            {pages.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className="text-slate-400 transition-colors hover:text-accent-light">{page.label}</Link>
              </li>
            ))}
          </ul>

          <h4 className="mb-2 mt-8 text-sm font-bold uppercase leading-6 tracking-wider text-white">{t('footer_working_hours')}</h4>
          <p className="flex items-start gap-3 text-base leading-6 text-slate-400 max-sm:justify-center">
            <Icon name="clock" className="mt-1 h-4 w-4 shrink-0 text-accent" />
            <span>{t('footer_working_days')}<br />{t('footer_working_time')}</span>
          </p>
        </div>

        {/* Contact */}
        <div className="max-sm:text-center lg:col-span-4 lg:pt-8">
          <h4 className="mb-2 text-sm font-bold uppercase leading-6 tracking-wider text-white">{t('contact_info_title')}</h4>
          <ul className="space-y-4 text-base leading-6 text-slate-400">
            <li className="flex items-start gap-3 max-sm:flex-col max-sm:items-center max-sm:gap-1.5">
              <Icon name="factory" className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>
                <span className="block font-semibold text-slate-200">{t('footer_factory')}</span>
                <address className="whitespace-pre-line not-italic">{t('footer_factory_address')}</address>
              </span>
            </li>
            <li className="flex items-start gap-3 max-sm:flex-col max-sm:items-center max-sm:gap-1.5">
              <Icon name="phone" className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span className="flex flex-col items-start gap-1 max-sm:items-center">
                <a href="tel:+251961363636" className="contact-link-light">+251 961 36 36 36</a>
                <a href="tel:+251967363636" className="contact-link-light">+251 967 36 36 36</a>
              </span>
            </li>
            <li className="flex items-start gap-3 max-sm:flex-col max-sm:items-center max-sm:gap-1.5">
              <Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span className="flex min-w-0 flex-col items-start gap-1 max-sm:items-center">
                <a href="mailto:hello@yadenno.com" className="contact-link-light break-all">{t('contact_info_email_2')}</a>
                <a href="mailto:yadennoplc@gmail.com" className="contact-link-light break-all">{t('contact_info_email')}</a>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="section-container flex flex-col items-center justify-between gap-2 py-4 text-sm text-slate-500 sm:flex-row">
          <p>© {year} Yadenno Plastics PLC. {t('footer_rights')}</p>
          <p>{t('contact_info_address')}</p>
        </div>
      </div>
    </footer>
  )
}
