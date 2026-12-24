import { ArrowUpRight } from 'lucide-react'
import { socials, external } from './Socials'
export function Contact({ data }) {
  return <section className="section-wrap section-block contact-section" id="contact">
    <h2>Let’s <em>connect.</em></h2>
    <p className="contact-intro">Saya terbuka untuk kesempatan kerja dan kolaborasi. Hubungi saya langsung lewat kanal berikut.</p>
    <div className="contact-list">{socials(data).filter(s => s.href).map(({ label, value, href, Icon }) => {
      const Tag = href ? 'a' : 'div'
      return <Tag key={label} {...(href ? { href, ...external(href) } : {})}><span className="contact-icon"><Icon aria-hidden="true"/></span><span><small>{label}</small><strong>{href ? value : 'Belum diisi'}</strong></span>{href && <ArrowUpRight className="contact-arrow"/>}</Tag>
    })}</div>
  </section>
}
