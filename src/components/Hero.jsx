import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icon.jsx'

export default function Hero() {
  const { t, localePath } = useLanguage()

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#eef6fb] via-[#f6fafd] to-white pt-[72px] sm:pt-20"
      aria-label="Yadenno Plastics PLC hero"
    >
      {/* Soft background light — no patterns */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[#dbeef8] opacity-70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />

      <div className="section-container relative grid items-center gap-14 py-14 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-16">
        {/* Text */}
        <div className="max-w-2xl max-lg:mx-auto max-lg:text-center">
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-white py-1.5 pl-1.5 pr-4 text-xs font-bold uppercase tracking-[.14em] text-accent-dark shadow-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
              <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            {t('hero_certified')} · ES ISO 1452-1 &amp; 2
          </p>

          <h1 className="text-[44px] font-black leading-[.98] tracking-[-.045em] text-primary sm:text-6xl lg:text-7xl">
            {t('hero_brand_prefix')} <span className="text-accent">{t('hero_brand_plastics')}</span> {t('hero_brand_suffix')}
          </h1>

          <p className="mt-6 text-xl font-bold text-primary sm:text-2xl">{t('hero_tagline')}</p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-steel max-lg:mx-auto sm:text-lg">
            {t('hero_description')}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row max-lg:justify-center">
            <Link
              to={`${localePath('/contact')}#quote`}
              className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-bold text-white shadow-[0_14px_30px_-8px_rgba(19,45,70,.45)] transition hover:-translate-y-0.5 hover:bg-primary-light"
            >
              {t('nav_quote')}
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
            </Link>
            <Link
              to={localePath('/products')}
              className="inline-flex min-h-[54px] items-center justify-center rounded-xl border border-primary/20 bg-white px-7 py-3 font-bold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40"
            >
              {t('hero_cta')}
            </Link>
          </div>

        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-square">
            {/* Soft circle behind the product */}
            <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-white via-[#eaf5fb] to-[#d6eaf5] shadow-[inset_0_2px_40px_rgba(255,255,255,.9),0_40px_80px_-30px_rgba(19,45,70,.35)] ring-1 ring-primary/5" aria-hidden="true" />

            <img
              src="/grey-bg.webp"
              alt="Yadenno UPVC pipe range"
              width="500"
              height="500"
              fetchPriority="high"
              className="relative h-full w-full object-contain p-[11%] drop-shadow-[0_30px_35px_rgba(19,45,70,.25)]"
            />

            {/* Location card */}
            <div className="absolute right-0 top-[8%] flex origin-top-right items-center gap-3 rounded-2xl border border-primary/5 bg-white/95 px-4 py-3 shadow-card-hover backdrop-blur max-sm:scale-90">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent-dark">
                <Icon name="factory" className="h-5 w-5" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-bold text-primary">{t('hero_location')}</span>
                <span className="block text-xs text-steel">{t('hero_manufacturer')} · {t('hero_country')}</span>
              </span>
            </div>

            {/* Quality card */}
            <div className="absolute bottom-[8%] left-0 flex origin-bottom-left items-center gap-3 rounded-2xl bg-primary px-4 py-3 text-white shadow-[0_20px_40px_-12px_rgba(19,45,70,.5)] max-sm:scale-90">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-bold tracking-wide text-accent-light">{t('hero_badge_title')}</span>
                <span className="block text-xs text-slate-300">{t('hero_badge_desc')}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
