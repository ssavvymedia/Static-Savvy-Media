import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs.jsx'
import Button from '../components/common/Button.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import FAQSection from '../components/sections/FAQSection.jsx'
import CTASection from '../components/sections/CTASection.jsx'
import { AuditBlock } from '../components/v2/V2Blocks.jsx'
import { ScrollReveal } from '../components/animations/ScrollReveal.jsx'
import { setSeo } from '../utils/seo.js'
import { faqPageSchema, breadcrumbListSchema } from '../utils/schema.js'
import { officeLocalBusiness, schemaGraph } from '../data/officeSchema.js'
import { founderPerson } from '../data/founder.js'
import { buildWhatsAppLink } from '../utils/helpers.js'
import { SITE_URL, WHATSAPP_NUMBER } from '../utils/constants.js'
import { ORG_SAME_AS, GBP_MAPS } from '../data/sameAs.js'
import '../styles/pages/city-landing.css'

const AREA_SERVED = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'Country', name: 'Malaysia' },
  { '@type': 'Country', name: 'Singapore' },
  { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Country', name: 'Philippines' },
]

/** Data-driven service page (src/data/serviceLandings.js). Shares the city page's card styles. */
export default function ServiceLandingTemplate({ service }) {
  const path = `/services/${service.slug}/`
  const pageUrl = `${SITE_URL}${path}`
  const waHref = buildWhatsAppLink(WHATSAPP_NUMBER, `Hi Static Savvy Media, I'd like a free review for ${service.name}.`)

  useEffect(() => {
    const office = officeLocalBusiness('madurai')
    const node = {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: service.answer,
      url: pageUrl,
      areaServed: AREA_SERVED,
      provider: { '@id': office?.['@id'] || `${SITE_URL}/#organization` },
    }
    const org = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Static Savvy Media', url: `${SITE_URL}/`, telephone: '+91 99440 40345', email: 'info@staticsavvymedia.com', sameAs: ORG_SAME_AS, foundingDate: '2021-10-01', founder: { '@id': `${SITE_URL}/about/deepan-kanz/#person` } }
    const crumbs = breadcrumbListSchema([
      { name: 'Home', item: '/' },
      { name: 'Services', item: '/services/' },
      { name: service.name, item: path },
    ])
    setSeo({
      title: service.title,
      description: service.description,
      canonical: pageUrl,
      schema: schemaGraph(node, office, org, founderPerson(SITE_URL), faqPageSchema(service.faqs), crumbs),
    })
  }, [service, path, pageUrl])

  return (
    <div className="city-page service-landing">
      <Breadcrumbs />

      {/* ---------------- HERO ---------------- */}
      <section className="city-hero service-landing__hero">
        <div className="container">
          <div className="city-hero__copy service-landing__intro">
            <p className="city-eyebrow">{service.eyebrow}</p>
            <h1 className="city-hero__title">{service.h1}</h1>
            <p className="city-hero__lead">{service.answer}</p>
            <div className="city-hero__actions">
              <Button href={waHref} variant="primary" size="lg" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</Button>
              <Button href="#audit" variant="ghost" size="lg">Get a free review</Button>
            </div>
            <ul className="city-trust" aria-label="Why businesses trust Static Savvy Media">
              <li><a href={GBP_MAPS.madurai} target="_blank" rel="noopener noreferrer"><strong>4.9★</strong> from 106 Google reviews</a></li>
              <li><strong>Since 2021</strong> founded in Madurai</li>
              <li><strong>Monthly</strong> no lock-in contracts</li>
              <li><strong>Your accounts</strong> you own every login</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- WHY ---------------- */}
      <section className="section city-intro">
        <div className="container city-intro__grid">
          <div className="city-intro__copy">
            <SectionHeading align="left" eyebrow="Why it matters" title={`What ${service.name} should do for your business`} />
            {service.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <aside className="city-card city-serve" aria-label="Who this is for">
            <p className="city-serve__label">Works well for</p>
            <ul className="city-checklist">
              {service.fits.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      {/* ---------------- WHAT'S INCLUDED ---------------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="What's included" title={`What our ${service.name} service includes`} />
          <div className="city-grid city-grid--3">
            {service.includes.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 60}>
                <article className="city-card">
                  <span className="city-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="section city-process">
        <div className="container">
          <SectionHeading eyebrow="Process" title="How we work" />
          <ol className="city-steps">
            {service.process.map((s, i) => (
              <li key={s.title} className="city-step">
                <span className="city-step__n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <FAQSection eyebrow="FAQs" title={`${service.name}: common questions`} faqs={service.faqs} />

      {/* ---------------- INTERNAL LINKS ---------------- */}
      <section className="section city-related">
        <div className="container">
          <SectionHeading eyebrow="Related" title="Related services and guides" />
          <ul className="city-related__list">
            {service.related.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
            <li><Link to="/services/">All services</Link></li>
          </ul>
        </div>
      </section>

      <CTASection
        eyebrow="Free review"
        title={`Get a free ${service.name} review`}
        subtitle="Send us your website, ad account or WhatsApp number. We reply with what to fix first, no obligation."
        primaryLabel="Chat on WhatsApp"
        primaryHref={waHref}
        secondaryLabel="View all services"
        secondaryTo="/services/"
      />

      <AuditBlock formId={`growth_audit_service_${service.slug.replace(/-/g, '_')}`} />
    </div>
  )
}
