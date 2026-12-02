import { useLanguage } from '../context/LanguageContext.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import ContactDetails from '../components/ContactDetails.jsx'
import Icon from '../components/Icon.jsx'
import { PageHeader, SectionHeading, Steps } from '../components/ui.jsx'

export default function Contact() {
  const { t } = useLanguage()

  const steps = [
    { icon: 'clipboard', n: 1 },
    { icon: 'chat', n: 2 },
    { icon: 'check', n: 3 },
    { icon: 'truck', n: 4 },
  ].map(({ icon, n }) => ({ icon, title: t(`order_${n}_title`), desc: t(`order_${n}_desc`) }))

  return (
    <div>
      <PageHeader eyebrow={t('nav_contact')} title={t('contact_title')} subtitle={t('contact_subtitle')} compact />

      <section className="section-container grid items-start gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        {/* Factory quotation information */}
        <div className="lg:py-6">
          <SectionHeading
            eyebrow={t('contact_quote_eyebrow')}
            title={t('contact_quote_title')}
            accent={t('contact_quote_title_accent')}
            desc={t('contact_quote_desc')}
          />
          <ContactDetails t={t} salesLabel={t('contact_call_sales')} emailLabel={t('contact_email')} />
        </div>

        {/* Quotation form */}
        <QuoteForm idPrefix="contact" id="quote" />
      </section>

      {/* How to order (new) */}
      <section className="bg-surface-light py-20 sm:py-24">
        <div className="section-container">
          <SectionHeading
            className="mb-12"
            eyebrow={t('order_eyebrow')}
            title={t('order_title')}
            accent={t('order_title_accent')}
            desc={t('order_desc')}
          />
          <Steps items={steps} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary text-white">
        <div className="section-container relative py-20 sm:py-24">
          <div className="mb-10 flex flex-col gap-6 max-lg:items-center lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading light eyebrow={t('contact_location_eyebrow')} title={t('contact_location_title')} />
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=9.037928,38.637822"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost-light w-fit shrink-0"
            >
              <Icon name="pin" className="h-4 w-4" />
              {t('contact_open_map')}
            </a>
          </div>
          <div className="aspect-[4/3] min-h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl sm:aspect-[16/6]">
            <iframe
              title={t('contact_map_title')}
              src="https://www.openstreetmap.org/export/embed.html?bbox=38.627822%2C9.031928%2C38.647822%2C9.043928&layer=mapnik&marker=9.037928%2C38.637822"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-slate-300 max-lg:justify-center">
            <Icon name="factory" className="h-4 w-4 text-accent" />
            {t('contact_info_address')}
          </p>
        </div>
      </section>
    </div>
  )
}
