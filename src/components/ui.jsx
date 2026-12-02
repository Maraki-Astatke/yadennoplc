import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

/** Small uppercase label above section headings. */
export function Eyebrow({ children, light = false, center = false }) {
  return (
    <p className={`eyebrow ${light ? 'text-accent-light' : 'text-accent-dark'} ${center ? 'justify-center' : 'max-lg:justify-center'}`}>
      {children}
    </p>
  )
}

/** Eyebrow + h2 + optional intro paragraph, used at the top of most sections. */
export function SectionHeading({ eyebrow, title, accent, desc, light = false, center = false, nowrap = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : 'max-lg:mx-auto max-lg:text-center'} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow light={light} center={center}>{eyebrow}</Eyebrow>}
      <h2 className={`section-title ${light ? 'text-white' : 'text-primary'}`}>
        {nowrap ? <span className="block sm:whitespace-nowrap">{title}</span> : title}
        {accent && <>{' '}<span className={`block text-accent ${nowrap ? 'sm:whitespace-nowrap' : ''}`}>{accent}</span></>}
      </h2>
      {desc && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-300' : 'text-steel'} ${center ? 'mx-auto' : 'max-lg:mx-auto'} max-w-2xl`}>
          {desc}
        </p>
      )}
    </div>
  )
}

/** Dark page banner with the page's single <h1>. Optional background image. */
export function PageHeader({ title, subtitle, eyebrow, image }) {
  const { t, localePath } = useLanguage()
  return (
    <section className="relative overflow-hidden bg-primary pt-[72px] sm:pt-20">
      {image && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${image}')` }}
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary/90 to-primary/70" aria-hidden="true" />
      <div className="bg-grid absolute inset-0 opacity-[.07]" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />

      <div className="section-container relative py-16 max-lg:text-center sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
          <Link to={localePath('/')} className="transition-colors hover:text-white">{t('nav_home')}</Link>
          <span className="mx-2 text-slate-500">/</span>
          <span className="text-slate-200">{eyebrow}</span>
        </nav>
        <h1 className="max-w-3xl max-lg:mx-auto text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300 max-lg:mx-auto">{subtitle}</p>}
        <div className="mt-8 h-1 w-16 rounded-full bg-accent max-lg:mx-auto" aria-hidden="true" />
      </div>
    </section>
  )
}

/** Accessible FAQ list using native <details>, so answers are in the HTML for crawlers. */
export function Faq({ items }) {
  return (
    <div className="divide-y divide-primary/10 overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-card">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left font-semibold text-primary transition-colors hover:bg-surface-light sm:px-8 [&::-webkit-details-marker]:hidden">
            <span className="text-base sm:text-lg">{item.q}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-dark transition-transform duration-300 group-open:rotate-180">
              <Icon name="chevron" className="h-4 w-4" strokeWidth={2.5} />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-steel sm:px-8">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Numbered steps laid out horizontally on desktop. */
export function Steps({ items, light = false }) {
  return (
    <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((step, i) => (
        <li
          key={step.title}
          className={`relative rounded-2xl border p-6 max-sm:text-center transition-all duration-300 hover:-translate-y-1 ${light
            ? 'border-white/10 bg-white/[.04] hover:border-accent/50 hover:bg-white/[.07]'
            : 'border-primary/10 bg-white shadow-card hover:border-accent/50 hover:shadow-card-hover'
            }`}
        >
          <div className="mb-5 flex items-center justify-between max-sm:justify-center">
            <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${light ? 'bg-accent/15 text-accent-light' : 'bg-accent/10 text-accent-dark'}`}>
              <Icon name={step.icon} className="h-6 w-6" />
            </span>
            <span className={`font-mono text-3xl font-bold max-sm:hidden ${light ? 'text-white/15' : 'text-primary/10'}`}>
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className={`text-lg font-bold ${light ? 'text-white' : 'text-primary'}`}>{step.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${light ? 'text-slate-300' : 'text-steel'}`}>{step.desc}</p>
        </li>
      ))}
    </ol>
  )
}

/** Closing call-to-action band used at the bottom of pages. */
export function CtaBand({ title, desc, button, spacing = 'py-16 sm:py-20' }) {
  const { localePath } = useLanguage()
  return (
    <section className={`section-container ${spacing}`}>
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center shadow-[0_30px_80px_rgba(19,45,70,.25)] sm:px-12 sm:py-16">
        <div className="bg-grid absolute inset-0 opacity-[.06]" aria-hidden="true" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 sm:text-lg">{desc}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to={`${localePath('/contact')}#quote`} className="btn-accent">
              {button}
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
