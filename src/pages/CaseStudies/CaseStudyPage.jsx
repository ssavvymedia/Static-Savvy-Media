import { useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import CTASection from '../../components/sections/CTASection.jsx'
import ContactFormSection from '../../components/sections/ContactFormSection.jsx'
import WhatsAppIcon from '../../components/common/WhatsAppIcon.jsx'
import { setSeo } from '../../utils/seo.js'
import { breadcrumbListSchema, organizationSchema } from '../../utils/schema.js'
import { schemaGraph } from '../../data/officeSchema.js'
import { buildWhatsAppLink } from '../../utils/helpers.js'
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, SITE_URL } from '../../utils/constants.js'
import { getCaseStudyBySlug, caseStudies, caseStudySchemaNode } from '../../data/caseStudies.js'
import '../../styles/pages/case-study.css'

function fmt(n) {
  return n == null ? '—' : Number(n).toLocaleString('en-IN')
}

export default function CaseStudyPage({ slug }) {
  const study = getCaseStudyBySlug(slug)
  useEffect(() => {
    if (!study) return undefined
    const canonical = `${SITE_URL}${study.path}`
    setSeo({
      title: study.title,
      description: study.description,
      canonical,
      ogType: 'article',
      ogImage: `${SITE_URL}${study.ogImage}`,
      robots: 'index,follow',
      schema: schemaGraph(
        organizationSchema(),
        breadcrumbListSchema({
          items: [
            { name: 'Home', item: `${SITE_URL}/` },
            { name: 'Case Studies', item: `${SITE_URL}/case-studies/` },
            { name: study.name, item: canonical },
          ],
        }),
        caseStudySchemaNode(study, SITE_URL),
      ),
    })
  }, [study])

  if (!study) return <Navigate to="/case-studies/" replace />

  const whatsappHref = buildWhatsAppLink(WHATSAPP_NUMBER, WHATSAPP_MESSAGE)
  const others = caseStudies.filter((c) => c.slug !== study.slug)

  return (
    <div className="cs-detail">
      <Breadcrumbs />
      <article>
        <header className="cs-detail__hero">
          <div className="container cs-detail__hero-inner">
            <p className="cs-detail__eyebrow">{study.industry} · {study.city}</p>
            <h1 className="cs-detail__h1">{study.h1}</h1>
            <p className="cs-detail__lede">{study.lede}</p>
            <ul className="cs-detail__facts">
              <li><span>Business</span> {study.type}</li>
              <li><span>Location</span> {study.city}</li>
              <li><span>Work</span> {study.scope}</li>
              {study.rating ? (
                <li>
                  <span>Google rating</span> {study.rating.toFixed(1)}★ from {study.reviews.toLocaleString('en-IN')} reviews (as of {study.ratingsAsOf})
                </li>
              ) : null}
            </ul>
          </div>
        </header>

        <div className="container">
          <figure className="cs-detail__figure">
            <img
              src={study.image}
              srcSet={`${study.image640} 640w, ${study.image} 1280w`}
              sizes="(max-width: 720px) 100vw, 960px"
              width={study.imageWidth}
              height={study.imageHeight}
              alt={`${study.name} website homepage`}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>Homepage of {study.name}, used as the featured image for this case study.</figcaption>
          </figure>
        </div>

        <section className="section">
          <div className="container cs-detail__grid">
            <div>
              <h2>What we did</h2>
              <p className="cs-detail__source">{study.workSource}</p>
              <ul className="cs-detail__work">
                {study.work.map((w) => <li key={w}>{w}</li>)}
              </ul>
              <p>
                {study.scopeLinks.map((l, i) => (
                  <span key={l.path}>
                    {i > 0 ? ' · ' : ''}
                    <Link to={l.path}>{l.name}</Link>
                  </span>
                ))}
                {' · '}
                <Link to={study.cityPath}>{study.city.includes('Madurai') ? 'Madurai' : study.city} location</Link>
                {study.site ? (
                  <>
                    {' · '}
                    <a href={study.site} target="_blank" rel="nofollow noopener noreferrer">Visit the website</a>
                  </>
                ) : null}
              </p>
            </div>
            <aside className="cs-detail__note">
              <h2>How to read these numbers</h2>
              <p>{study.metricsNote}</p>
              <p>None of the figures below is a guarantee of future results for another business.</p>
            </aside>
          </div>
        </section>

        {study.gsc ? (
          <section className="section section--alt">
            <div className="container">
              <h2>Google Search Console</h2>
              <p className="cs-detail__source">{study.gsc.source}</p>
              <div className="cs-detail__windows">
                {study.gsc.windows.map((w) => (
                  <div className="cs-detail__window" key={w.label}>
                    <h3>{w.label}</h3>
                    <p className="cs-detail__role">{w.role}</p>
                    <dl>
                      <div><dt>Clicks</dt><dd>{fmt(w.clicks)}</dd></div>
                      <div><dt>Impressions</dt><dd>{fmt(w.impressions)}</dd></div>
                      <div><dt>CTR</dt><dd>{w.ctr || '—'}</dd></div>
                      <div><dt>Average position</dt><dd>{w.position || '—'}</dd></div>
                    </dl>
                    <p><strong>Top query (by clicks):</strong> {w.topQuery}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {study.gbp ? (
          <section className="section">
            <div className="container">
              <h2>Google Business Profile, {study.gbp.period}</h2>
              <p className="cs-detail__source">
                {study.gbp.source}
                {!study.gbp.datesConfirmed ? ' Exact calendar dates for this pull were not confirmed in the source note.' : ''}
              </p>
              <ul className="cs-detail__metrics">
                {study.gbp.items.map((m) => (
                  <li key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                    {m.note ? <em>{m.note}</em> : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : (
          <section className="section">
            <div className="container">
              <h2>Google Business Profile Performance</h2>
              <p>No GBP Performance figures (calls, directions or website clicks) are on file for this client, so none are shown.</p>
            </div>
          </section>
        )}

        {study.ranks?.length ? (
          <section className="section section--alt">
            <div className="container">
              <h2>Dated rank checks</h2>
              <ul className="cs-detail__ranks">
                {study.ranks.map((r) => <li key={r.text}>{r.text}</li>)}
              </ul>
            </div>
          </section>
        ) : null}

        {study.missing?.length ? (
          <section className="section">
            <div className="container">
              <h2>What is not on this page</h2>
              <ul className="cs-detail__missing">
                {study.missing.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="section section--alt">
          <div className="container">
            <h2>More client work</h2>
            <ul className="cs-detail__more">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link to={c.path}>
                    <img src={c.image640} width="640" height="400" alt="" loading="lazy" decoding="async" />
                    <span>{c.name}</span>
                    <small>{c.city} · {c.scope}</small>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/case-studies/">
                  <span>All case studies</span>
                  <small>Client work index</small>
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </article>

      <CTASection
        eyebrow=""
        title="Want a clear plan for your own search visibility?"
        subtitle="We will review your website and Google Business Profile and send a written plan. Quotes are custom; we do not guarantee rankings or a set number of leads."
        primaryLabel={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', verticalAlign: 'middle' }}>
            <WhatsAppIcon size={22} />
            <span>Chat on WhatsApp</span>
          </span>
        }
        primaryHref={whatsappHref}
        secondaryLabel="Contact form"
        secondaryTo="/contact/"
      />
      <ContactFormSection />
    </div>
  )
}
