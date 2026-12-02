import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from '../components/Icon.jsx'
import { PageHeader, SectionHeading } from '../components/ui.jsx'

const PN_CLASSES = [
  { pn: 'PN4', bar: 4, useKey: 'products_pn4_use' },
  { pn: 'PN6', bar: 6, useKey: 'products_pn6_use' },
  { pn: 'PN10', bar: 10, useKey: 'products_pn10_use' },
  { pn: 'PN16', bar: 16, useKey: 'products_pn16_use' },
]

export default function Products() {
  const { t, localePath } = useLanguage()

  const inquiry = [1, 2, 3, 4, 5].map((n) => t(`products_inquiry_${n}`))

  return (
    <div>
      <PageHeader eyebrow={t('nav_products')} title={t('products_title')} subtitle={t('products_subtitle')} />

      {/* Product grid */}
      <section className="section-container py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover"
            >
              {/* Image */}
              <div className="relative flex h-56 items-center justify-center overflow-hidden border-b border-primary/5 bg-surface-light">
                <img
                  src={product.image}
                  alt={t(product.nameKey)}
                  loading="lazy"
                  className="h-full w-full object-contain p-7 drop-shadow-[0_16px_18px_rgba(19,45,70,.18)] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent-dark shadow-sm ring-1 ring-primary/10">
                  <Icon name={product.icon} className="h-3.5 w-3.5" strokeWidth={2} />
                  {t(product.tagKey)}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6 max-sm:text-center sm:p-7">
                <h2 className="text-xl font-bold text-primary">{t(product.nameKey)}</h2>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-steel">{t(product.descriptionKey)}</p>

                <dl className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-surface-light px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-steel">{t(product.specLabelKey)}</dt>
                    <dd className="mt-1 text-base font-bold text-primary">{t(product.pressureKey)}</dd>
                  </div>
                  <div className="rounded-xl bg-surface-light px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-steel">{t('products_spec_diameter')}</dt>
                    <dd className="mt-1 text-base font-bold text-primary">{t(product.diameterKey)}</dd>
                  </div>
                </dl>

                <ul aria-label={t('products_spec_use')} className="mt-5 min-h-[56px] space-y-2 text-sm text-steel">
                  {product.useKeys.map((key) => (
                    <li key={key} className="flex items-start gap-2.5 text-left max-sm:justify-center">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" strokeWidth={2.5} />
                      <span>{t(key)}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6">
                  <Link
                    to={`${localePath('/contact')}#quote`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent-dark transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    {t('products_learn_more')}
                    <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
                  </Link>
                </div>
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

      {/* Inquiry checklist (new) */}
      <section className="section-container py-20 sm:py-24">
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

    </div>
  )
}
