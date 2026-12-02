import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Icon from '../components/Icon.jsx'
import { Eyebrow, SectionHeading, Faq, CtaBand } from '../components/ui.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Home() {
  const { t, localePath } = useLanguage()

  const specs = [
    { value: '50–250', label: t('home_spec_diameter') },
    { value: 'PN4–PN16', label: t('home_spec_pressure') },
    { value: 'ES ISO 1452-1 & 2', label: t('home_spec_quality') },
    { value: t('hero_country'), label: t('home_supply_title') },
  ]

  const reasons = [
    { title: t('home_why_1_title'), desc: t('home_why_1_desc'), icon: 'shield' },
    { title: t('home_why_2_title'), desc: t('home_why_2_desc'), icon: 'ruler' },
    { title: t('home_why_3_title'), desc: t('home_why_3_desc'), icon: 'factory' },
  ]

  const products = [
    {
      image: '/orange-bg.webp',
      alt: 'UPVC Pressure Pipes',
      title: t('home_product_pressure_title'),
      description: t('home_product_pressure_desc'),
      specification: t('home_product_pressure_spec'),
      icon: 'droplet',
    },
    {
      image: '/grey-bg.webp',
      alt: 'UPVC Sewerage Pipes',
      title: t('home_product_sewerage_title'),
      description: t('home_product_sewerage_desc'),
      specification: t('home_product_sewerage_spec'),
      icon: 'layers',
      featured: true,
    },
    {
      image: '/circut.webp',
      alt: 'UPVC Electrical Conduit',
      title: t('home_product_conduit_title'),
      description: t('home_product_conduit_desc'),
      specification: t('home_product_conduit_spec'),
      icon: 'bolt',
    },
  ]

  const qualityChecks = [
    { title: t('home_quality_diameter'), description: t('home_quality_diameter_desc'), icon: 'frame' },
    { title: t('home_quality_wall'), description: t('home_quality_wall_desc'), icon: 'rings' },
    { title: t('home_quality_weight'), description: t('home_quality_weight_desc'), icon: 'scale' },
    { title: t('home_quality_socket'), description: t('home_quality_socket_desc'), icon: 'coupling' },
  ]

  const applications = [
    t('home_app_water'), t('home_app_boreholes'), t('home_app_irrigation'),
    t('home_app_sewerage'), t('home_app_conduit'), t('home_app_infrastructure'),
  ]

  const faqs = [1, 2, 3, 4, 5, 6].map((n) => ({ q: t(`faq_${n}_q`), a: t(`faq_${n}_a`) }))

  return (
    <div>
      <Hero />

      {/* Key product specifications */}
      <section className="bg-white">
        <div className="section-container py-8 sm:py-10">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10 shadow-card lg:grid-cols-4">
            {specs.map((spec) => (
              <div key={spec.label} className="flex flex-col bg-white px-5 py-5 text-center sm:px-7 lg:text-left">
                <dd className="text-base font-extrabold text-primary sm:text-xl">{spec.value}</dd>
                <dt className="order-last mt-0.5 text-[10px] font-bold uppercase tracking-wider text-steel sm:text-[11px]">{spec.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why Yadenno */}
      <section className="bg-white pb-16 pt-8 sm:pb-20 sm:pt-10">
        <div className="section-container grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="max-lg:text-center">
            <Eyebrow>Yadenno Plastics PLC</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">{t('home_why_title')}</h2>

            <ul className="mt-8 divide-y divide-primary/10 border-y border-primary/10">
              {reasons.map((reason) => (
                <li key={reason.title} className="flex gap-4 py-5 max-lg:flex-col max-lg:items-center max-lg:gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-dark">
                    <Icon name={reason.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-primary sm:text-lg">{reason.title}</h3>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-steel">{reason.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link to={localePath('/about')} className="btn-accent mt-8 w-fit max-lg:mx-auto">
              {t('home_read_more')}
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>

          {/* Product video */}
          <div className="overflow-hidden rounded-2xl border border-primary/10 bg-primary shadow-card-hover">
            <video
              src="/videoplayback.mp4"
              className="aspect-video w-full object-cover"
              muted
              playsInline
              controls
              preload="metadata"
            />
          </div>
        </div>
      </section>

      {/* ── Product Section ── */}
      <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
        <div className="bg-grid absolute inset-0 opacity-[.05]" aria-hidden="true" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="section-container relative">
          <div className="mb-12 flex flex-col gap-6 max-lg:items-center lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              light
              eyebrow={t('home_products_eyebrow')}
              title={t('home_products_title')}
              desc={t('home_products_desc')}
            />
            <Link to={localePath('/products')} className="btn-ghost-light w-fit shrink-0">
              {t('home_see_all')}
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>

          <div className="grid items-stretch gap-6 md:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.title}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white/[.04] transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:bg-white/[.07] ${product.featured ? 'border-accent/50' : 'border-white/10'}`}
              >
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b from-white to-slate-100 p-4 sm:h-60">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-accent shadow-lg">
                    <Icon name={product.icon} className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6 max-sm:items-center max-sm:text-center">
                  <h3 className="text-xl font-extrabold text-white">{product.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{product.description}</p>
                  <p className="mt-1 inline-flex w-fit rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white">
                    {product.specification}
                  </p>
                  <Link
                    to={`${localePath('/contact')}#quote`}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent transition-colors hover:text-accent-light"
                  >
                    {t('home_request_specs')}
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quality Assurance Section ── */}
      <section className="bg-white py-20 sm:py-24">
        <div className="section-container">
          <div className="mb-12 max-lg:text-center">
            <Eyebrow>{t('home_quality_eyebrow')}</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              <span className="block sm:whitespace-nowrap">{t('home_quality_title')}</span>
              <span className="block text-accent sm:whitespace-nowrap">{t('home_quality_title_accent')}</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-steel sm:text-lg">{t('home_quality_desc')}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {qualityChecks.map((item) => (
                <div key={item.title} className="rounded-3xl border border-primary/10 bg-white p-7 max-sm:text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover sm:p-8">
                  <span className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-dark max-sm:mx-auto">
                    <Icon name={item.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-steel sm:text-[17px]">{item.description}</p>
                </div>
              ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-primary to-primary-light p-6 text-white max-sm:items-center max-sm:text-center sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4 max-sm:flex-col max-sm:gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <Icon name="shield" className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold sm:text-xl">{t('home_certified')}</h3>
            </div>
            <p className="text-sm text-slate-300 sm:text-base">{t('home_certified_standard')}</p>
          </div>
        </div>
      </section>

      {/* ── Applications and Supply Section ── */}
      <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
        <div className="bg-grid absolute inset-0 opacity-[.05]" aria-hidden="true" />
        <div className="section-container relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="max-lg:text-center">
              <SectionHeading
                light
                eyebrow={t('home_applications_eyebrow')}
                title={t('home_applications_title')}
                accent={t('home_applications_title_accent')}
                desc={t('home_applications_desc')}
              />

              <ul className="mt-8 flex flex-wrap gap-3 max-lg:justify-center">
                {applications.map((application) => (
                  <li
                    key={application}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/15"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {application}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-2xl max-lg:text-center sm:p-10">
              <div className="absolute inset-y-0 left-0 w-1.5 bg-accent" aria-hidden="true" />
              <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-accent-dark max-lg:justify-center">
                <Icon name="pin" className="h-4 w-4" />
                {t('home_factory_from')}
              </p>
              <h3 className="mt-3 text-2xl font-extrabold text-primary sm:text-3xl">{t('home_factory_location')}</h3>
              <p className="text-xl text-steel">{t('home_factory_city')}</p>

              <div className="mt-8 border-t border-primary/10 pt-6">
                <h4 className="flex items-center gap-2 text-lg font-bold text-primary max-lg:justify-center">
                  <Icon name="truck" className="h-5 w-5 text-accent-dark" />
                  {t('home_supply_title')}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-steel">{t('home_supply_desc')}</p>
                <Link to={`${localePath('/contact')}#quote`} className="btn-accent mt-6">
                  {t('home_discuss_order')}
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ (new) ── */}
      <section className="bg-surface-light pb-10 pt-20 sm:pb-12 sm:pt-24">
        <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow={t('faq_eyebrow')} title={t('faq_title')} desc={t('faq_desc')} />
            <div className="mt-8 flex flex-wrap gap-3 max-lg:justify-center">
              {[
                { href: 'tel:+251961363636', label: '+251 961 36 36 36' },
                { href: 'tel:+251967363636', label: '+251 967 36 36 36' },
              ].map((phone) => (
                <a key={phone.href} href={phone.href} className="inline-flex items-center gap-3 rounded-xl border border-primary/10 bg-white px-5 py-4 font-semibold text-primary shadow-card transition hover:border-accent hover:text-accent-dark">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-dark">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>
                  {phone.label}
                </a>
              ))}
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand spacing="pb-16 pt-6 sm:pb-20 sm:pt-8" title={t('home_cta_title')} desc={t('home_cta_desc')} button={t('home_cta_button')} />
    </div>
  )
}
