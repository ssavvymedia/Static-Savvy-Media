/**
 * Public case studies. Numbers come only from:
 *   - /workspace/ssm-seo/case-studies-2026-12/ (SUMMARY.md and CSVs, pulled 1 Dec 2026)
 *   - Existing portfolio records (Google ratings re-checked on Maps, 31 Oct 2026;
 *     services and work logged in October 2026 client reports)
 * No invented results, no start-date claims where the start date is unknown,
 * no guarantees. V Smart Associates is intentionally omitted (on hold).
 */
export const CASE_STUDIES_PUBLISHED = '2026-12-05'
export const RATINGS_AS_OF = '31 October 2026'
export const GSC_PULLED = '1 December 2026'

export const caseStudies = [
  {
    slug: 'care-to-cure-clinic',
    portfolioKey: 'care-to-cure',
    name: 'CARE to CURE Clinic',
    shortName: 'CARE to CURE',
    path: '/case-studies/care-to-cure-clinic/',
    type: 'Physiotherapy centre',
    city: 'Ellis Nagar, Madurai',
    cityPath: '/locations/madurai/',
    industry: 'Healthcare',
    industryPath: '/industries/healthcare-clinics/',
    scope: 'SEO and Google Business Profile',
    scopeLinks: [
      { name: 'SEO in Madurai', path: '/services/seo/madurai/' },
      { name: 'Local SEO in Madurai', path: '/services/local-seo/madurai/' },
    ],
    rating: 5.0,
    reviews: 774,
    ratingsAsOf: RATINGS_AS_OF,
    site: 'https://caretocuredr.com/',
    image: '/images/clients/care-to-cure-1280.webp',
    image640: '/images/clients/care-to-cure-640.webp',
    imageWidth: 1280,
    imageHeight: 800,
    ogImage: '/og/casestudies-care-to-cure.jpg',
    title: 'CARE to CURE Clinic, Madurai: SEO Case Study | Static Savvy',
    description:
      'CARE to CURE Clinic in Ellis Nagar, Madurai: physiotherapy SEO and Google Business Profile work, 5.0★ from 774 reviews (31 Oct 2026), and dated GBP figures.',
    h1: 'CARE to CURE Clinic, Madurai: SEO and Google Business Profile case study',
    lede:
      'CARE to CURE Clinic is a physiotherapy centre in Ellis Nagar, Madurai. Static Savvy Media works on its Google Business Profile and SEO. This page uses only dated figures we have on file. It does not claim a contract start date, and it does not promise that another clinic will see the same numbers.',
    work: [
      'Google Business Profile categories and description',
      'Monthly Google Business Profile posts',
      'Weekly blog plan',
      'Keyword research (72 keywords)',
      'Rank tracking',
    ],
    workSource: 'October 2026 client reports, as recorded on our portfolio records.',
    metricsNote:
      'The clinic’s Search Console property was in the connected account on 1 December 2026 but was unverified, so no Google Search Console clicks or impressions are published here. No engagement start date is on file.',
    gbp: {
      period: '1–31 October 2026',
      datesConfirmed: true,
      source:
        'GBP Performance, recorded in the CARE to CURE October 2026 SEO report (added 2 November 2026).',
      items: [
        { value: '33', label: 'Calls' },
        { value: '86', label: 'Direction requests' },
        { value: '35', label: 'Website clicks' },
        { value: '24', label: 'Chat clicks' },
        { value: '178', label: 'Total interactions', note: '+22.8% vs October 2025 (prior-year absolute not recorded).' },
        { value: '4,162', label: 'Profile views', note: '−32.4% vs October 2025. Breakdown: Search mobile 3,229; Maps mobile 569; Search desktop 312; Maps desktop 52.' },
      ],
    },
    gsc: null,
    ranks: [
      {
        text: '“physiotherapy in Ellis Nagar” was #1 in a top-5 web results check on 30 October 2026 (compared with a 19 October check). This was a web-results check, not a full Maps pack export.',
      },
      {
        text: 'The listing appeared at #3 in Places for “best physiotherapist in Madurai” in the same 30 October 2026 report. Method: top-5 web results, not a full Maps pack export.',
      },
    ],
    missing: [
      'SSM start date is not on file, so there is no confirmed before-and-after window.',
      'Google Search Console data was not available (property unverified, 1 December 2026).',
      'No GBP Performance export is on file for months other than October 2026.',
    ],
  },
  {
    slug: 'aaganyan-hardwares',
    portfolioKey: 'aaganyan-hardwares',
    name: 'Aaganyan Hardwares',
    shortName: 'Aaganyan Hardwares',
    path: '/case-studies/aaganyan-hardwares/',
    type: 'Architectural hardware store',
    city: 'Madurai',
    cityPath: '/locations/madurai/',
    industry: 'Home, interiors and building',
    industryPath: null,
    scope: 'SEO and Google Business Profile',
    scopeLinks: [
      { name: 'SEO in Madurai', path: '/services/seo/madurai/' },
      { name: 'Local SEO in Madurai', path: '/services/local-seo/madurai/' },
    ],
    rating: 5.0,
    reviews: 59,
    ratingsAsOf: RATINGS_AS_OF,
    site: 'https://www.aaganyanhardwares.com/',
    image: '/images/clients/aaganyan-hardwares-1280.webp',
    image640: '/images/clients/aaganyan-hardwares-640.webp',
    imageWidth: 1280,
    imageHeight: 800,
    ogImage: '/og/casestudies-aaganyan-hardwares.jpg',
    title: 'Aaganyan Hardwares, Madurai: SEO Case Study | Static Savvy',
    description:
      'Aaganyan Hardwares in Madurai: SEO and Google Business Profile work, 5.0★ from 59 reviews (31 Oct 2026), and dated Search Console and Maps figures.',
    h1: 'Aaganyan Hardwares, Madurai: SEO and Google Business Profile case study',
    lede:
      'Aaganyan Hardwares is an architectural hardware store in Madurai. Static Savvy Media works on its website SEO and Google Business Profile. Search Console figures below are official totals for dated windows. The agency start date is not on file, so the 2025 window is retained history, not a confirmed pre-start baseline.',
    work: [
      'Google Business Profile description and services',
      'Schema and 301 redirect fixes',
      'Dealer pages: Hettich, Häfele, Ebco, Quba',
      'Thin blogs consolidated with 301s',
      'Monthly Google Business Profile posts and blogs',
    ],
    workSource: 'October 2026 client reports, as recorded on our portfolio records.',
    metricsNote:
      'Search Console property sc-domain:aaganyanhardwares.com, final data pulled on 1 December 2026 (GSC dates are Pacific Time). Retained daily data begins 19 July 2025, which looks like the roughly 16-month retention cutoff, not a launch date. A true pre-start window cannot be defined.',
    gsc: {
      source:
        'Google Search Console query_search_analytics, dataState=final, pulled 1 December 2026 (Asia/Calcutta).',
      windows: [
        {
          label: '1 August–31 October 2026',
          role: 'Latest three full calendar months with complete final data',
          clicks: 388,
          impressions: 30432,
          ctr: '1.27%',
          position: '7.06',
          topQuery: '“aaganyan hardwares”, 12 clicks, 140 impressions, average position 1.49. Next by clicks: “g profile handle” (8 clicks, 486 impressions, position 6.62) and “imex window fittings” (8 clicks, 118 impressions, position 1.18).',
        },
        {
          label: '1 August–31 October 2025',
          role: 'Earliest three full months still in Search Console — retained history only, not a confirmed pre-start baseline',
          clicks: 249,
          impressions: 20472,
          ctr: '1.22%',
          position: '8.83',
          topQuery: '“imex window fittings”, 7 clicks, 85 impressions, average position 1.04.',
        },
      ],
    },
    gbp: {
      period: 'September 2026',
      datesConfirmed: false,
      source:
        'Google Business Profile Manager figures reported after a September 2026 pull (exact start and end dates were not written down). Prior-year absolute numbers were not recorded.',
      items: [
        { value: '40', label: 'Calls', note: 'Stated as up 90% vs September the previous year; prior-year absolute not recorded.' },
        { value: '84', label: 'Direction requests', note: 'Stated as double the previous year; prior-year absolute not recorded.' },
        { value: '4', label: 'Website clicks from the profile' },
        { value: '2,490', label: 'Profile views', note: 'Stated as up 62% vs September the previous year; prior-year absolute not recorded.' },
        { value: '132', label: 'Total interactions', note: 'Stated as up 83% vs September the previous year; prior-year absolute not recorded.' },
      ],
    },
    ranks: [
      {
        text: '12 October 2026, SerpApi from Madurai (9.9252, 78.1198): “door locks Madurai” and “door lock shop Madurai” #1; “architectural hardware Madurai” #2; “hardware shop Madurai” and “modular kitchen accessories Madurai” were not in the top 20. This is a Maps search check, not a GBP Performance export.',
      },
      {
        text: 'A 9 October 2026 baseline noted in the 12 October report had “architectural hardware Madurai” at #3.',
      },
      {
        text: '19 October 2026 Maps check, from the portfolio record: top 3 for 5 of 20 tracked keywords (up from 3 on 14 October); #2 on Maps for “door lock”, “door hinges”, “door stopper” and “digital door lock”.',
      },
    ],
    missing: [
      'The actual SSM start date is not on file, so 2025 Search Console totals are not a pre-start baseline.',
      'GBP Performance figures for September 2026 do not have a confirmed day range, and there is no later GBP export on file.',
      'Undated “last 6 months” GBP totals from the same pull are omitted because the start and end dates were not recorded.',
    ],
  },
  {
    slug: 'dhee-eves-beauty-care',
    portfolioKey: 'dhee-eves',
    name: 'Dhee Eve’s Beauty Care',
    shortName: 'Dhee Eve’s Beauty Care',
    path: '/case-studies/dhee-eves-beauty-care/',
    type: 'Beauty parlour and training academy',
    city: 'Shenoy Nagar, Madurai',
    cityPath: '/locations/madurai/',
    industry: 'Beauty and salon',
    industryPath: null,
    scope: 'Google Business Profile, with website Search Console data on file',
    scopeLinks: [
      { name: 'Local SEO in Madurai', path: '/services/local-seo/madurai/' },
      { name: 'SEO in Madurai', path: '/services/seo/madurai/' },
    ],
    rating: 4.9,
    reviews: 1270,
    ratingsAsOf: RATINGS_AS_OF,
    site: 'https://dheeevesbeautycare.com/',
    image: '/images/clients/dhee-eves-1280.webp',
    image640: '/images/clients/dhee-eves-640.webp',
    imageWidth: 1280,
    imageHeight: 800,
    ogImage: '/og/casestudies-dhee-eves.jpg',
    title: 'Dhee Eve’s Beauty Care, Madurai Case Study | Static Savvy',
    description:
      'Dhee Eve’s Beauty Care in Shenoy Nagar, Madurai: Google Business Profile work, 4.9★ from 1,270 reviews (31 Oct 2026), and dated Search Console figures.',
    h1: 'Dhee Eve’s Beauty Care, Madurai: Google Business Profile and SEO case study',
    lede:
      'Dhee Eve’s Beauty Care is a beauty parlour and training academy in Shenoy Nagar, Madurai. The work logged on file is Google Business Profile optimisation. Search Console figures for the website are included with dates. The agency start date is not independently confirmed.',
    work: [
      'Beauty Parlour category added',
      'Five new services and nine service descriptions',
      'Service areas',
      'Review replies',
      'Keyword research',
    ],
    workSource: 'October 2026 client reports, as recorded on our portfolio records.',
    metricsNote:
      'Search Console property https://dheeevesbeautycare.com/, final data pulled on 1 December 2026 (GSC dates are Pacific Time). The earliest recorded impression is 16 October 2025. That is an inferred first-impression date, not a confirmed contract start. No Google Business Profile Performance (calls, directions, website clicks) is on file.',
    gsc: {
      source:
        'Google Search Console query_search_analytics, dataState=final, pulled 1 December 2026 (Asia/Calcutta).',
      windows: [
        {
          label: '1 August–31 October 2026',
          role: 'Latest three full calendar months with complete final data',
          clicks: 69,
          impressions: 9096,
          ctr: '0.76%',
          position: '8.26',
          topQuery: '“eves beauty parlour madurai”, 4 clicks, 97 impressions, average position 2.33.',
        },
        {
          label: '16 July–15 October 2025',
          role: 'Three months before the inferred first-impression date of 16 October 2025 — the API returned no rows (0 clicks, 0 impressions)',
          clicks: 0,
          impressions: 0,
          ctr: null,
          position: null,
          topQuery: 'No queries in this window.',
        },
      ],
    },
    gbp: null,
    ranks: [
      {
        text: '“beauty parlour Gandhi Nagar Madurai” was #3 in a top-5 web results check on 20 October 2026, via the website. This was a web-results check, not a Maps pack export.',
      },
    ],
    missing: [
      'The SSM start date is not independently confirmed. 16 October 2025 is only the first Search Console impression on file.',
      'No GBP Performance figures (calls, directions or website clicks from Maps) are on file.',
    ],
  },
]

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((study) => study.slug === slug) || null
}

export function caseStudySchemaNode(study, host = 'https://www.staticsavvymedia.com') {
  const url = `${host}${study.path}`
  return {
    '@type': ['Article', 'CaseStudy'],
    '@id': `${url}#casestudy`,
    headline: study.h1,
    name: study.name,
    description: study.description,
    image: `${host}${study.ogImage}`,
    url,
    mainEntityOfPage: url,
    datePublished: CASE_STUDIES_PUBLISHED,
    dateModified: CASE_STUDIES_PUBLISHED,
    inLanguage: 'en',
    author: { '@id': `${host}/about/deepan-kanz/#person` },
    publisher: { '@id': `${host}/#organization` },
    about: {
      '@type': 'LocalBusiness',
      name: study.name,
      url: study.site,
      address: {
        '@type': 'PostalAddress',
        addressLocality: study.city.includes(',') ? study.city.split(',')[0].trim() : study.city,
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
    },
  }
}

export function caseStudyExtraNodes(host, orgId, slug) {
  const study = getCaseStudyBySlug(slug)
  return study ? [caseStudySchemaNode(study, host)] : []
}
