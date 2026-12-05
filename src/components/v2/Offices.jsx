import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_HREF } from '../../utils/constants.js'
import '../../styles/pages/page-v2.css'

/* The real offices (addresses match the GBP / LocalBusiness data in seoConfig + constants).
 * Three offices (owner, 5 Dec 2026): Madurai HQ, Thoothukudi, Rawang. One phone line for all. */
export const OFFICES = [
  {
    key: 'madurai', tag: 'Head office', name: 'Madurai HQ', to: '/locations/madurai/',
    lines: ['2nd Floor, 4/3, Srinivasa Perumal Koil St', 'Kamarajar Salai, Madurai 625009', 'Tamil Nadu, India'],
    phone: { label: 'Chat on WhatsApp', href: WHATSAPP_HREF },
    hours: 'Mon–Sat, 9:00 AM – 6:30 PM IST',
    map: '2nd Floor, 4/3, Srinivasa Perumal Koil St, Kamarajar Salai, Madurai 625009',
  },
  {
    key: 'thoothukudi', tag: 'Office', name: 'Thoothukudi', to: '/locations/thoothukudi/',
    lines: ['90, Peria Kadai St, Matha Koil', 'Thoothukudi 628001', 'Tamil Nadu, India'],
    phone: { label: 'Chat on WhatsApp', href: WHATSAPP_HREF },
    hours: 'By appointment',
    map: '90, Peria Kadai St, Matha Koil, Thoothukudi 628001',
  },
  {
    key: 'rawang', tag: 'Malaysia office', name: 'Rawang, Selangor', to: '/locations/malaysia/',
    lines: ['2, 9, Jalan Anggun 2J, Taman Anggun', '48000 Rawang, Selangor', 'Malaysia'],
    phone: { label: 'Chat on WhatsApp', href: WHATSAPP_HREF },
    hours: 'By appointment',
    map: '2, 9, Jalan Anggun 2J, Taman Anggun, 48000 Rawang, Selangor, Malaysia',
  },
]

/* Map iframe mounts only once its slot scrolls into view (Google Maps embed is ~300 KB of JS). */
function MapFrame({ name, q }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || show) return undefined
    if (!('IntersectionObserver' in window)) { const t = setTimeout(() => setShow(true)); return () => clearTimeout(t) }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setShow(true); io.disconnect() } }, { rootMargin: '0px 0px 200px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [show])
  return (
    <div ref={ref} className="pv2-map" aria-hidden={show ? undefined : 'true'}>
      {show && <iframe className="pv2-map" title={`Map: Static Savvy Media ${name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`} referrerPolicy="no-referrer-when-downgrade" width="600" height="220" />}
    </div>
  )
}

export default function Offices({ title = 'Three offices, one team.', eyebrow = 'Our offices', maps = false, id = 'offices' }) {
  return (
    <section className="hv2 hv2-section pv2-sec" data-section="offices" aria-labelledby={`${id}-title`}>
      <div className="hv2-wrap">
        <span className="hv2-eyebrow">{eyebrow}</span>
        <h2 className="hv2-h2" id={`${id}-title`}>{title}</h2>
        <ul className="pv2-offices">
          {OFFICES.map((o) => (
            <li key={o.key} className="pv2-office">
              {maps && (
                <MapFrame name={o.name} q={o.map} />
              )}
              <div className="pv2-office__body">
                <span className="pv2-tag">{o.tag}</span>
                <h3>{o.name}</h3>
                <address>{o.lines.map((l) => <span key={l}>{l}</span>)}</address>
                <p className="pv2-office__meta">{o.hours}</p>
                <div className="pv2-office__links">
                  <a href={o.phone.href} target="_blank" rel="noopener noreferrer">{o.phone.label}</a>
                  <Link to={o.to}>Office page →</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
