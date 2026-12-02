import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from '../components/Icon.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/ui.jsx'

const PRODUCT_ICONS = {
  'pressure-pipe': 'droplet',
  'drainage-pipe': 'layers',
  'electrical-conduit': 'bolt',
}

const PN_CLASSES = [
  { pn: 'PN4', bar: 4, useKey: 'products_pn4_use' },
  { pn: 'PN6', bar: 6, useKey: 'products_pn6_use' },
  { pn: 'PN10', bar: 10, useKey: 'products_pn10_use' },
  { pn: 'PN16', bar: 16, useKey: 'products_pn16_use' },
]

const BENEFIT_ICONS = ['shield', 'droplet', 'feather', 'beaker', 'check', 'clock']

export default function Products() {
  const { t, localePath } = useLanguage()

  const benefits = BENEFIT_ICONS.map((icon, i) => ({
    icon,
    title: t(`products_benefit_${i + 1}_title`),
    desc: t(`products_benefit_${i + 1}_desc`),
  }))

  const inquiry = [1, 2, 3, 4, 5].map((n) => t(`products_inquiry_${n}`))

  return (
    <div>
      <PageHeader eyebrow={t('nav_products')} title={t('products_title')} subtitle={t('products_subtitle')} />

      {/* Product grid */}
      <section className="section-container py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover"
            >
              <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gradient-to-b from-surface-light to-white p-6">
                <div className="bg-grid-dark absolute inset-0 opacity-70" aria-hidden="true" />
                <img
                  src={product.image}
                  alt={t(product.nameKey)}
                  loading="lazy"
                  className="relative h-full w-full object-contain drop-shadow-lg transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent shadow-lg">
                  <Icon name={PRODUCT_ICONS[product.id] || 'layers'} className="h-5 w-5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 max-sm:text-center sm:p-7">
                <h2 className="mb-2 text-xl font-extrabold text-primary">{t(product.nameKey)}</h2>
                <p className="mb-6 flex-1 text-base leading-relaxed text-steel">{t(product.descriptionKey)}</p>

                <dl className="divide-y divide-primary/5 rounded-2xl border border-primary/10 bg-surface-light/70 text-sm">
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-steel">{t('products_spec_pressure')}</dt>
                    <dd className="font-mono font-semibold text-primary">{t(product.pressureKey)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-steel">{t('products_spec_diameter')}</dt>
                    <dd className="font-mono font-semibold text-primary">{t(product.diameterKey)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="shrink-0 text-steel">{t('products_spec_use')}</dt>
                    <dd className="text-right font-semibold text-primary">{t(product.useKey)}</dd>
                  </div>
                </dl>

                <Link
                  to={`${localePath('/contact')}#quote`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  {t('products_learn_more')}
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PN class guide (new) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="section-container">
          <SectionHeading
            className="mb-10"
            eyebrow={t('products_pn_eyebrow')}
            title={t('products_pn_title')}
            desc={t('products_pn_desc')}
          />

          <div className="overflow-x-auto rounded-2xl border border-primary/10 shadow-card">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest">{t('products_pn_col_class')}</th>
                  <th scope="col" className="px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest">{t('products_pn_col_pressure')}</th>
                  <th scope="col" className="px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest">{t('products_pn_col_head')}</th>
                  <th scope="col" className="px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest">{t('products_pn_col_use')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/5 bg-white">
                {PN_CLASSES.map((row) => (
                  <tr key={row.pn} className="transition-colors hover:bg-accent/5">
                    <th scope="row" className="px-6 py-5">
                      <span className="inline-flex rounded-lg bg-accent/15 px-3 py-1 font-mono text-sm font-bold text-accent-dark">{row.pn}</span>
                    </th>
                    <td className="px-6 py-5 font-semibold text-primary">{row.bar} bar</td>
                    <td className="px-6 py-5 text-steel">≈ {row.bar * 10} m</td>
                    <td className="px-6 py-5 text-steel">{t(row.useKey)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-steel max-lg:justify-center max-lg:text-center">
            <Icon name="clipboard" className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" />
            {t('products_pn_note')}
          </p>
        </div>
      </section>

      {/* Why UPVC (new) */}
      <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
        <div className="bg-grid absolute inset-0 opacity-[.05]" aria-hidden="true" />
        <div className="section-container relative">
          <SectionHeading
            light
            className="mb-12"
            eyebrow={t('products_why_eyebrow')}
            title={t('products_why_title')}
            accent={t('products_why_title_accent')}
            desc={t('products_why_desc')}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-white/10 bg-white/[.04] p-6 max-sm:text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[.07]">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-light max-sm:mx-auto">
                  <Icon name={b.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry checklist (new) */}
      <section className="section-container pt-20 sm:pt-24">
        <div className="grid items-center gap-10 rounded-3xl border border-primary/10 bg-white p-8 shadow-card sm:p-12 lg:grid-cols-2">
          <div className="max-lg:text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">{t('products_inquiry_title')}</h2>
            <p className="mt-3 text-steel">{t('contact_quote_desc')}</p>
          </div>
          <ul className="grid gap-3">
            {inquiry.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-xl bg-surface-light px-4 py-3 font-medium text-primary">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                  <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={t('home_cta_title')} desc={t('home_cta_desc')} button={t('home_cta_button')} />
    </div>
  )
}
