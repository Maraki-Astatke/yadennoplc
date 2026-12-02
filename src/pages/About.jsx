import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from '../components/Icon.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/ui.jsx'

export default function About() {
  const { t } = useLanguage()

  const values = [1, 2, 3].map((n) => ({ title: t(`about_value_${n}`), desc: t(`about_value_${n}_desc`) }))
  const valueIcons = ['shield', 'truck', 'factory']

  const stats = [
    { value: '50–250', label: t('home_spec_diameter') },
    { value: 'PN4–PN16', label: t('home_spec_pressure') },
    { value: 'ES ISO 1452', label: t('home_spec_quality') },
    { value: t('hero_country'), label: t('home_supply_title') },
  ]

  const serve = [
    { icon: 'building', n: 1 },
    { icon: 'droplet', n: 2 },
    { icon: 'sprout', n: 3 },
    { icon: 'bolt', n: 4 },
  ].map(({ icon, n }) => ({ icon, title: t(`about_serve_${n}_title`), desc: t(`about_serve_${n}_desc`) }))

  const checks = [
    { title: t('home_quality_diameter'), desc: t('home_quality_diameter_desc') },
    { title: t('home_quality_wall'), desc: t('home_quality_wall_desc') },
    { title: t('home_quality_weight'), desc: t('home_quality_weight_desc') },
    { title: t('home_quality_socket'), desc: t('home_quality_socket_desc') },
  ]

  return (
    <div>
      <PageHeader eyebrow={t('nav_about')} title={t('about_title')} subtitle={t('hero_tagline')} image="/fabrica.webp" />

      {/* Intro + stats */}
      <section className="bg-white">
        <div className="section-container py-16 sm:py-20">
          <p className="mx-auto max-w-4xl text-center text-xl leading-relaxed text-primary sm:text-2xl">
            {t('about_intro')}
          </p>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col bg-white px-6 py-7 text-center">
                <dt className="order-2 mt-1 font-mono text-[11px] font-bold uppercase tracking-widest text-steel">{s.label}</dt>
                <dd className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Mission + Facility */}
      <section className="bg-surface-light py-16 sm:py-20">
        <div className="section-container grid items-stretch gap-8 lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl shadow-card-hover">
            <img src="/fabrica.webp" alt={t('about_facility_title')} width="1600" height="897" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/10 to-transparent" aria-hidden="true" />
            <p className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-primary">
              <Icon name="pin" className="h-4 w-4 text-accent-dark" />
              {t('hero_location')}
            </p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-card max-sm:text-center">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-dark max-sm:mx-auto">
                <Icon name="sprout" className="h-6 w-6" />
              </span>
              <h2 className="mb-3 text-2xl font-bold text-primary">{t('about_mission_title')}</h2>
              <p className="leading-relaxed text-steel">{t('about_mission_desc')}</p>
            </div>
            <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-card max-sm:text-center">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-dark max-sm:mx-auto">
                <Icon name="factory" className="h-6 w-6" />
              </span>
              <h2 className="mb-3 text-2xl font-bold text-primary">{t('about_facility_title')}</h2>
              <p className="leading-relaxed text-steel">{t('about_facility_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we serve (new) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="section-container">
          <SectionHeading className="mb-12" eyebrow={t('about_serve_eyebrow')} title={t('about_serve_title')} accent={t('about_serve_title_accent')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serve.map((s) => (
              <div key={s.title} className="group rounded-2xl border border-primary/10 bg-white p-6 shadow-card max-sm:text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-accent max-sm:mx-auto transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality control (new) */}
      <section className="bg-surface-light py-20 sm:py-24">
        <div className="section-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow={t('about_quality_eyebrow')}
            title={t('about_quality_title')}
            accent={t('about_quality_title_accent')}
            desc={t('about_quality_desc')}
          />
          <ul className="grid gap-3">
            {checks.map((c) => (
              <li key={c.title} className="flex items-start gap-4 rounded-2xl border border-primary/10 bg-white p-5 shadow-card">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                  <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                </span>
                <span>
                  <span className="block font-bold text-primary">{c.title}</span>
                  <span className="text-sm text-steel">{c.desc}</span>
                </span>
              </li>
            ))}
            <li className="flex items-center gap-4 rounded-2xl bg-primary p-5 text-white">
              <Icon name="shield" className="h-7 w-7 shrink-0 text-accent" />
              <span className="text-sm">{t('home_certified_standard')}</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden bg-primary">
        <div className="bg-grid absolute inset-0 opacity-[.05]" aria-hidden="true" />
        <div className="section-container relative py-20 sm:py-24">
          <h2 className="section-title mb-12 text-center text-white">{t('about_values_title')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, i) => (
              <div key={value.title} className="rounded-3xl border border-white/10 bg-white/[.04] p-8 max-sm:text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <div className="mb-6 flex items-center justify-between max-sm:justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                    <Icon name={valueIcons[i]} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-3xl font-bold text-white/15 max-sm:hidden">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations (new) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="section-container">
          <SectionHeading className="mb-10" eyebrow={t('about_locations_eyebrow')} title={t('about_locations_title')} />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: 'factory', label: t('footer_factory'), text: t('contact_info_address') },
              { icon: 'building', label: t('contact_office_label'), text: t('contact_office_address') },
              { icon: 'clock', label: t('footer_working_hours'), text: `${t('footer_working_days')} · ${t('footer_working_time')}` },
            ].map((loc) => (
              <div key={loc.label} className="flex gap-4 rounded-2xl border border-primary/10 bg-surface-light/60 p-6 max-sm:flex-col max-sm:items-center max-sm:gap-3 max-sm:text-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <Icon name={loc.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-accent-dark">{loc.label}</h3>
                  <p className="font-semibold leading-relaxed text-primary">{loc.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={t('home_cta_title')} desc={t('home_cta_desc')} button={t('home_cta_button')} />
    </div>
  )
}
