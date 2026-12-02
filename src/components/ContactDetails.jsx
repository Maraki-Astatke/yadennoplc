import Icon from './Icon.jsx'

/** Office / factory / phone / email grid shown beside the quote form. */
export default function ContactDetails({ t, salesLabel, emailLabel }) {
  const items = [
    { icon: 'building', label: t('contact_office_label'), body: <p className="text-steel">{t('contact_office_address')}</p> },
    {
      icon: 'phone',
      label: salesLabel,
      body: (
        <>
          <a href="tel:+251961363636" className="contact-link">+251 961 36 36 36</a>
          <a href="tel:+251967363636" className="contact-link">+251 967 36 36 36</a>
        </>
      ),
    },
    { icon: 'factory', label: t('footer_factory'), body: <p className="font-semibold text-primary">{t('contact_info_address')}</p> },
    {
      icon: 'mail',
      label: emailLabel,
      body: (
        <>
          <a href="mailto:hello@yadenno.com" className="contact-link break-words text-[15px]">hello@yadenno.com</a>
          <a href="mailto:yadennoplc@gmail.com" className="contact-link break-words text-[15px]">yadennoplc@gmail.com</a>
        </>
      ),
    },
  ]

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="flex gap-3 rounded-2xl border border-primary/10 bg-surface-light/60 p-4 max-sm:flex-col max-sm:items-center max-sm:text-center sm:p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
            <Icon name={item.icon} className="h-5 w-5" />
          </span>
          <div className="flex min-w-0 flex-col items-start leading-relaxed max-sm:items-center">
            <h3 className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-accent-dark">{item.label}</h3>
            {item.body}
          </div>
        </div>
      ))}
    </div>
  )
}
