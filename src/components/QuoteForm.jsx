import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icon.jsx'

const INITIAL_FORM = { name: '', phone: '', diameter: '', pnClass: '', orderDetails: '' }

/**
 * Factory quotation form: collects order details and hands them off to
 * WhatsApp as a pre-filled message. Used on both the Home and Contact
 * pages so the logic and field set only need to be maintained in one
 * place. `idPrefix` keeps input ids unique when the form is rendered
 * more than once on the same page.
 */
export default function QuoteForm({ idPrefix = 'quote', id }) {
  const { t } = useLanguage()
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = [
      'Hello Yadenno Sales, I would like a factory quotation.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Pipe diameter: ${form.diameter}`,
      `PN class: ${form.pnClass}`,
      `Order details: ${form.orderDetails}`,
    ].join('\n')
    window.open(`https://wa.me/251961363636?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  const fields = [
    { id: `${idPrefix}-name`, key: 'name', label: t('home_full_name'), type: 'text', placeholder: t('home_full_name_placeholder') },
    { id: `${idPrefix}-phone`, key: 'phone', label: t('home_phone_number'), type: 'tel', placeholder: '+251 9XX XXX XXX' },
    { id: `${idPrefix}-diameter`, key: 'diameter', label: t('home_pipe_diameter'), type: 'text', placeholder: t('home_pipe_diameter_placeholder') },
    { id: `${idPrefix}-pn-class`, key: 'pnClass', label: t('home_pn_class'), type: 'text', placeholder: t('home_pn_class_placeholder') },
  ]

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className="relative grid h-full grid-cols-1 content-start gap-5 overflow-hidden rounded-3xl border border-primary/10 bg-white p-6 shadow-card-hover sm:grid-cols-2 sm:p-9"
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-accent-light to-primary" aria-hidden="true" />
      <div className="flex items-center gap-3 border-b border-primary/10 pb-5 sm:col-span-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-dark">
          <Icon name="clipboard" className="h-5 w-5" />
        </span>
        <p className="text-lg font-bold text-primary">{t('home_quote_eyebrow')}</p>
      </div>
      {fields.map((field) => (
        <div key={field.id}>
          <label htmlFor={field.id} className="mb-1.5 block text-sm font-semibold text-primary">{field.label}</label>
          <input
            id={field.id}
            name={field.key}
            type={field.type}
            required
            value={form[field.key]}
            onChange={handleChange}
            placeholder={field.placeholder}
            className="w-full rounded-xl border border-primary/15 bg-surface-light/60 px-4 py-3 text-primary placeholder:text-steel/60 transition focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/15"
          />
        </div>
      ))}

      <div className="sm:col-span-2">
        <label htmlFor={`${idPrefix}-order-details`} className="mb-1.5 block text-sm font-semibold text-primary">{t('home_order_details')}</label>
        <textarea
          id={`${idPrefix}-order-details`}
          name="orderDetails"
          required
          value={form.orderDetails}
          onChange={handleChange}
          rows={4}
          className="w-full resize-none rounded-xl border border-primary/15 bg-surface-light/60 px-4 py-3 text-primary transition focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/15"
        />
      </div>

      <button type="submit" className="btn-accent w-full py-3.5 text-base sm:col-span-2">
        <Icon name="chat" className="h-5 w-5" />
        {t('hero_whatsapp')}
      </button>

      {submitted && (
        <p role="status" className="rounded-xl bg-green-50 px-4 py-3 text-center text-sm text-green-700 sm:col-span-2">
          {t('contact_form_success')}
        </p>
      )}
      <p className="text-center text-sm text-steel sm:col-span-2">{t('home_quote_note')}</p>
    </form>
  )
}
