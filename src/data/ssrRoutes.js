import { cityPages } from './cityPages.js'
import { serviceLandings } from './serviceLandings.js'
import { pricingServiceNodes, PRICING_COUNTRIES, UNLISTED_PRICING_PATHS } from './masterPricing.js'
import { PORTFOLIO_PATH } from './portfolioLinks.js'

/**
 * Routes whose real page component is server-rendered at build time (scripts/seo/prerender-heads.mjs)
 * so the raw HTML carries the same H1, body copy, FAQs and internal links visitors see, plus a
 * Service + LocalBusiness + FAQPage + BreadcrumbList JSON-LD graph built from that render.
 * Order: Madurai first, then Malaysia (Rawang / Kuala Lumpur). `office` picks the LocalBusiness node ('malaysia' now maps to the Madurai node: no Malaysian address, 24 Nov 2026).
 * Plain data only (no JSX): loaded by Node at build time.
 */
export const ssrRoutes = [
  { route: '/about/', module: '/src/pages/About/About.jsx', kind: 'about', office: 'madurai' },
  { route: '/locations/madurai/', module: '/src/pages/Locations/Madurai.jsx', office: 'madurai', service: 'Digital marketing agency in Madurai', serviceType: 'Digital marketing', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/services/seo/madurai/', module: '/src/pages/ServiceLocations/SEO/SEO_Madurai.jsx', office: 'madurai', service: 'SEO services in Madurai', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/services/social-media-marketing/madurai/', module: '/src/pages/ServiceLocations/SocialMedia/SocialMedia_Madurai.jsx', office: 'madurai', service: 'Social media marketing in Madurai', serviceType: 'Social media marketing', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/services/social-media-marketing/malaysia/', module: '/src/pages/ServiceLocations/SocialMedia/SocialMedia_Malaysia.jsx', office: 'malaysia', service: 'Social media marketing in Malaysia', serviceType: 'Social media marketing', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/services/seo/chennai/', module: '/src/pages/ServiceLocations/SEO/SEO_Chennai.jsx', office: 'madurai', service: 'SEO services in Chennai', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Chennai', containedInPlace: { '@type': 'State', name: 'Tamil Nadu' } } },
  { route: '/services/local-seo/madurai/', module: '/src/pages/ServiceLocations/LocalSEO/LocalSEO_Madurai.jsx', office: 'madurai', service: 'Local SEO and Google Business Profile optimisation in Madurai', serviceType: 'Local SEO', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/services/website-design-development/madurai/', module: '/src/pages/ServiceLocations/WebsiteDevelopment/WebsiteDevelopment_Madurai.jsx', office: 'madurai', service: 'Website design and development in Madurai', serviceType: 'Website design', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/services/geo-aeo-ai-search/madurai/', module: '/src/pages/ServiceLocations/GEOAEO/GEOAEO_Madurai.jsx', office: 'madurai', service: 'GEO & AEO (AI search optimisation) in Madurai', serviceType: 'Generative engine optimization', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/industries/textiles-madurai/', module: '/src/pages/Industries/TextilesMadurai.jsx', office: 'madurai', service: 'Digital marketing for textile businesses in Madurai', serviceType: 'Digital marketing', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/locations/malaysia/', module: '/src/pages/Locations/Malaysia.jsx', office: 'malaysia', service: 'Digital marketing in Malaysia', serviceType: 'Digital marketing', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/services/seo/malaysia/', module: '/src/pages/ServiceLocations/SEO/SEO_Malaysia.jsx', office: 'malaysia', service: 'SEO services in Malaysia', serviceType: 'Search engine optimization', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/services/seo/kuala-lumpur/', module: '/src/pages/ServiceLocations/SEO/SEO_KualaLumpur.jsx', office: 'malaysia', service: 'SEO services in Kuala Lumpur', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Kuala Lumpur' } },
  { route: '/services/google-ads/kuala-lumpur/', module: '/src/pages/ServiceLocations/GoogleAds/GoogleAds_KualaLumpur.jsx', office: 'malaysia', service: 'Google Ads management in Kuala Lumpur', serviceType: 'Google Ads management', area: { '@type': 'City', name: 'Kuala Lumpur' } },
  { route: '/services/local-seo/malaysia/', module: '/src/pages/ServiceLocations/LocalSEO/LocalSEO_Malaysia.jsx', office: 'malaysia', service: 'Local SEO in Malaysia', serviceType: 'Local SEO', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/services/ai-business-automation/malaysia/', module: '/src/pages/ServiceLocations/AIBusinessAutomation/AIBusinessAutomation_Malaysia.jsx', office: 'malaysia', service: 'AI business automation in Malaysia', serviceType: 'Business automation', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/industries/smes-malaysia-grant-eligible/', module: '/src/pages/Industries/SMEsMalaysia.jsx', office: 'malaysia', service: 'Digital marketing for Malaysian SMEs', serviceType: 'Digital marketing', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/blog/affordable-seo-company-madurai-pricing/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: 'Affordable SEO and Google Business Profile management in Madurai', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Madurai' }, published: '2026-10-28' },
  { route: '/blog/gbp-not-showing-on-google-maps-causes-fixes/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: 'Google Business Profile optimisation in Madurai', serviceType: 'Local SEO', area: { '@type': 'City', name: 'Madurai' }, published: '2026-11-04' },
  { route: '/blog/how-long-does-seo-take-madurai/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: 'SEO services in Madurai', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Madurai' }, published: '2026-10-25' },
  { route: '/blog/seo-agency-in-madurai-first-90-days/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: 'SEO services in Madurai', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Madurai' }, published: '2026-11-30' },
  { route: '/blog/is-seo-worth-it-small-business-madurai/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: 'SEO services in Madurai', serviceType: 'Search engine optimization', area: { '@type': 'City', name: 'Madurai' }, published: '2026-10-25' },
  { route: '/blog/facebook-instagram-google-ads-agency-madurai/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: "Facebook, Instagram and Google Ads in Madurai: How Local Businesses Should Run Paid Ads", serviceType: 'Digital marketing', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/blog/whatsapp-marketing-madurai-businesses/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: "WhatsApp Marketing for Madurai Businesses: Turn Chats Into Customers", serviceType: 'Digital marketing', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/blog/website-design-company-madurai-checklist/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: "Hiring a Website Design Company in Madurai? Use This Checklist First", serviceType: 'Digital marketing', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/blog/how-to-choose-digital-marketing-agency-malaysia/', module: '/src/pages/Blog/StaticBlogPost.jsx', published: '2026-10-24', modified: '2026-10-29', office: 'malaysia', service: "How to Choose a Digital Marketing Agency in Malaysia: A Buyer\u2019s Checklist for SMEs", serviceType: 'Digital marketing', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/blog/small-business-marketing-company-malaysia/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'malaysia', service: 'Digital marketing for small businesses in Malaysia', serviceType: 'Digital marketing', area: { '@type': 'Country', name: 'Malaysia' }, published: '2026-11-09' },
  { route: '/blog/seo-cost-malaysia-price-guide/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'malaysia', service: 'SEO services in Malaysia (Kuala Lumpur and Selangor)', serviceType: 'Search engine optimization', area: { '@type': 'Country', name: 'Malaysia' }, published: '2026-10-25' },
  { route: '/blog/google-business-profile-optimisation-malaysia/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'malaysia', service: "Google Business Profile Optimisation in Malaysia: A Step-by-Step Guide for SMEs", serviceType: 'Digital marketing', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/blog/social-media-marketing-malaysia-smes/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'malaysia', service: "Social Media Marketing in Malaysia: A Practical Plan for SMEs", serviceType: 'Digital marketing', area: { '@type': 'Country', name: 'Malaysia' } },
  { route: '/blog/digital-marketing-coimbatore-manufacturers-b2b/', module: '/src/pages/Blog/StaticBlogPost.jsx', office: 'madurai', service: "Digital Marketing for Coimbatore Manufacturers: Getting B2B and Export Enquiries Online", serviceType: 'Digital marketing', area: { '@type': 'State', name: 'Tamil Nadu' } },
  { route: '/services/advertising-agency/madurai/', module: '/src/pages/ServiceLocations/Advertising/AdvertisingAgency_Madurai.jsx', office: 'madurai', service: 'Digital Advertising in Madurai', serviceType: 'Online advertising', area: { '@type': 'City', name: 'Madurai' } },
  { route: '/locations/tamil-nadu/', module: '/src/pages/Locations/TamilNadu.jsx', office: 'madurai', service: 'Digital Marketing in Tamil Nadu', serviceType: 'Digital marketing', area: { '@type': 'State', name: 'Tamil Nadu' } },
  { route: '/blog/top-digital-marketing-companies-in-madurai/', module: '/src/pages/Blog/TopCompaniesMadurai.jsx', kind: 'article', office: 'madurai', published: '2026-10-22', modified: '2026-11-10' },
  { route: '/blog/best-web-hosting-india-malaysia-small-business/', module: '/src/pages/Blog/StaticBlogPost.jsx', kind: 'article', office: 'madurai', published: '2026-10-28' },
  { route: '/blog/agentic-ai-tools-small-business-marketing/', module: '/src/pages/Blog/StaticBlogPost.jsx', kind: 'article', office: 'malaysia', published: '2026-10-28' },

  /* ---- Batch 2 (28 Oct 2026): every remaining real route (hubs, generic services, pricing, industries, case studies, utility, legacy guides) ---- */
  {'route': '/about/deepan-kanz/', 'module': '/src/pages/About/Founder.jsx', 'kind': 'page', 'pageType': 'ProfilePage'},
  {'route': '/about/reviews/', 'module': '/src/pages/About/Reviews.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/services/', 'module': '/src/pages/Services/Services.jsx', 'kind': 'page', 'pageType': 'CollectionPage'},
  {'route': '/services/seo/', 'module': '/src/pages/Services/SEO.jsx', 'office': 'madurai', 'service': 'SEO services', 'serviceType': 'Search engine optimization', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/geo-aeo-ai-search/', 'module': '/src/pages/Services/GEOAEO.jsx', 'office': 'madurai', 'service': 'GEO and AEO for AI search', 'serviceType': 'Generative engine optimization', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/local-seo/', 'module': '/src/pages/Services/LocalSEO.jsx', 'office': 'madurai', 'service': 'Local SEO services', 'serviceType': 'Local SEO', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/google-ads/', 'module': '/src/pages/Services/GoogleAds.jsx', 'office': 'madurai', 'service': 'Google Ads management', 'serviceType': 'Pay-per-click advertising', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/social-media-marketing/', 'module': '/src/pages/Services/SocialMediaMarketing.jsx', 'office': 'madurai', 'service': 'Social media marketing', 'serviceType': 'Social media marketing', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/website-design-development/', 'module': '/src/pages/Services/WebsiteDesignDevelopment.jsx', 'office': 'madurai', 'service': 'Website design and development', 'serviceType': 'Website design and development', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/ai-business-automation/', 'module': '/src/pages/Services/AIBusinessAutomation.jsx', 'office': 'madurai', 'service': 'AI business automation', 'serviceType': 'AI automation', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/corporate-photography-video/', 'module': '/src/pages/Services/CorporatePhotographyVideo.jsx', 'office': 'madurai', 'service': 'Corporate photography and video', 'serviceType': 'Photography and videography', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/ai-video-creation/', 'module': '/src/pages/Services/AIVideoCreation.jsx', 'office': 'madurai', 'service': 'AI video creation', 'serviceType': 'Video production', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/product-photography-creative-design/', 'module': '/src/pages/Services/ProductPhotographyCreativeDesign.jsx', 'office': 'madurai', 'service': 'Product photography and creative design', 'serviceType': 'Product photography', 'area': [{'@type': 'Country', 'name': 'India'}, {'@type': 'Country', 'name': 'Malaysia'}]},
  {'route': '/services/seo/thoothukudi/', 'module': '/src/pages/ServiceLocations/SEO/SEO_Thoothukudi.jsx', 'office': 'madurai', 'service': 'SEO services in Thoothukudi', 'serviceType': 'Search engine optimization', 'area': {'@type': 'City', 'name': 'Thoothukudi'}},
  {'route': '/services/local-seo/thoothukudi/', 'module': '/src/pages/ServiceLocations/LocalSEO/LocalSEO_Thoothukudi.jsx', 'office': 'madurai', 'service': 'Local SEO services in Thoothukudi', 'serviceType': 'Local SEO', 'area': {'@type': 'City', 'name': 'Thoothukudi'}},
  {'route': '/services/google-ads/thoothukudi/', 'module': '/src/pages/ServiceLocations/GoogleAds/GoogleAds_Thoothukudi.jsx', 'office': 'madurai', 'service': 'Google Ads management in Thoothukudi', 'serviceType': 'Pay-per-click advertising', 'area': {'@type': 'City', 'name': 'Thoothukudi'}},
  {'route': '/locations/', 'module': '/src/pages/Locations/Locations.jsx', 'kind': 'page', 'pageType': 'CollectionPage'},
  {'route': '/locations/thoothukudi/', 'module': '/src/pages/Locations/Thoothukudi.jsx', 'kind': 'page', 'pageType': 'WebPage', 'office': 'thoothukudi'},
  {'route': '/industries/', 'module': '/src/pages/Industries/Industries.jsx', 'kind': 'page', 'pageType': 'CollectionPage'},
  { route: '/industries/manufacturing-b2b/', module: '/src/pages/Industries/ManufacturingB2B.jsx', office: 'madurai', service: 'Digital marketing for manufacturing and B2B companies', serviceType: 'Digital marketing', area: [{ '@type': 'State', name: 'Tamil Nadu' }, { '@type': 'Country', name: 'India' }, { '@type': 'Country', name: 'Malaysia' }] },
  { route: '/growth-audit/', module: '/src/pages/GrowthAudit/GrowthAudit.jsx', kind: 'page', pageType: 'WebPage', office: 'madurai' },
  /* Lead magnet: was client-rendered only (no H1/body in raw HTML, CLS 0.28 on mobile). */
  { route: '/free-visibility-checklist/', module: '/src/pages/LeadMagnet/VisibilityChecklist.jsx', kind: 'page', pageType: 'WebPage', office: 'madurai' },
  { route: '/solutions/', module: '/src/pages/Solutions/Solutions.jsx', kind: 'page', pageType: 'CollectionPage' },
  {'route': '/industries/retail-ecommerce/', 'module': '/src/pages/Industries/RetailEcommerce.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/industries/healthcare-clinics/', 'module': '/src/pages/Industries/HealthcareClinics.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/industries/education-training/', 'module': '/src/pages/Industries/EducationTraining.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/industries/hospitality-hotels/', 'module': '/src/pages/Industries/HospitalityHotels.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/industries/port-marine-industrial-thoothukudi/', 'module': '/src/pages/Industries/PortMarineIndustrialThoothukudi.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/industries/real-estate-builders/', 'module': '/src/pages/Industries/RealEstateBuilders.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/case-studies/', 'module': '/src/pages/CaseStudies/CaseStudies.jsx', 'kind': 'page', 'pageType': 'CollectionPage'},
  {'route': '/case-studies/client-1/', 'module': '/src/pages/CaseStudies/Client1.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/case-studies/client-2/', 'module': '/src/pages/CaseStudies/Client2.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/case-studies/client-3/', 'module': '/src/pages/CaseStudies/Client3.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/case-studies/client-4/', 'module': '/src/pages/CaseStudies/Client4.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/contact/', 'module': '/src/pages/Utility/Contact.jsx', 'kind': 'page', 'pageType': 'ContactPage'},
  {'route': '/faq/', 'module': '/src/pages/Utility/FAQ.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/privacy-policy/', 'module': '/src/pages/Utility/PrivacyPolicy.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/terms/', 'module': '/src/pages/Utility/Terms.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/sitemap/', 'module': '/src/pages/Utility/Sitemap.jsx', 'kind': 'page', 'pageType': 'WebPage'},
  {'route': '/blog/', 'module': '/src/pages/Blog/Blog.jsx', 'kind': 'page', 'pageType': 'CollectionPage'},
  {'route': '/blog/local-marketing/', 'module': '/src/pages/Blog/LocalMarketing.jsx', 'kind': 'page', 'pageType': 'CollectionPage'},
  {'route': '/blog/what-is-generative-engine-optimization/', 'module': '/src/pages/Blog/WhatIsGEO.jsx', 'kind': 'article', 'office': 'madurai', 'published': '2026-08-01'},
  {'route': '/blog/what-is-answer-engine-optimization/', 'module': '/src/pages/Blog/WhatIsAEO.jsx', 'kind': 'article', 'office': 'madurai', 'published': '2026-08-01', 'modified': '2026-10-29'},
  {'route': '/blog/seo-agency-madurai-complete-guide/', 'module': '/src/pages/Blog/SEO.jsx', 'kind': 'article', 'office': 'madurai', 'published': '2026-08-15'},
  {'route': '/blog/digital-marketing-malaysia-sme-grant-guide/', 'module': '/src/pages/Blog/MalaysiaGrantGuide.jsx', 'kind': 'article', 'office': 'malaysia', 'published': '2026-08-20'},
  {'route': '/blog/local-seo-thoothukudi-businesses/', 'module': '/src/pages/Blog/LocalSEOThoothukudi.jsx', 'kind': 'article', 'office': 'madurai', 'published': '2026-08-25'},
  /* Unlisted per-country pricing pages (noindex,nofollow): prices server-rendered for direct loads. */
  ...PRICING_COUNTRIES.map((c) => ({ route: UNLISTED_PRICING_PATHS[c.key], module: '/src/pages/Pricing/CountryPricing.jsx', props: { country: c.key }, kind: 'page', pageType: 'WebPage', office: 'org', noCrumbs: true, extraNodes: pricingServiceNodes('https://www.staticsavvymedia.com', 'https://www.staticsavvymedia.com/#organization', c.key) })),
  /* Private client portfolio (noindex,nofollow): WebPage + Organization only, no review schema. */
  { route: PORTFOLIO_PATH, module: '/src/pages/Portfolio/Portfolio.jsx', kind: 'page', pageType: 'WebPage', office: 'org', noCrumbs: true },
  /* Diwali 2026 campaign page: WebPage + Organization, no breadcrumb trail. */
  { route: '/diwali-2026/', module: '/src/pages/Diwali/Diwali2026.jsx', kind: 'page', pageType: 'WebPage', office: 'org', noCrumbs: true },
  /* Data-driven service pages (src/data/serviceLandings.js): Meta ads, WhatsApp marketing. */
  ...serviceLandings.map((sv) => ({ route: `/services/${sv.slug}/`, module: '/src/pages/Services/ServiceLanding.jsx', props: { slug: sv.slug }, office: 'madurai', service: sv.name, serviceType: sv.serviceType, area: [{ '@type': 'Country', name: 'India' }, { '@type': 'Country', name: 'Malaysia' }, { '@type': 'Country', name: 'Singapore' }, { '@type': 'Country', name: 'United Arab Emirates' }] })),
  /* City landing pages (src/data/cityPages.js). The LocalBusiness node is always a real office
   * (Madurai HQ, also for Malaysian pages). areaServed is the city. No street address
   * is invented for Theni, Erode, Singapore or Dubai. */
  ...cityPages.map((c) => ({
    route: `/locations/${c.slug}/`,
    module: '/src/pages/Locations/CityLanding.jsx',
    props: { slug: c.slug },
    office: c.office && c.office !== 'org' ? c.office : 'madurai',
    service: `Digital marketing in ${c.name}`,
    serviceType: 'Digital marketing',
    area: ((main) => (c.areaServedExtra?.length ? [main, ...c.areaServedExtra] : main))({ '@type': c.areaType, name: c.name, ...(c.containedIn ? { containedInPlace: { '@type': c.containedIn === 'Tamil Nadu' ? 'State' : 'Country', name: c.containedIn } } : {}) }),
  })),
]
