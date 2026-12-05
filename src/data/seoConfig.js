import { newBlogPosts } from "./newBlogPosts.js";
import { cityPages } from "./cityPages.js";
import { serviceLandings } from "./serviceLandings.js";
import { PRICING_COUNTRIES, UNLISTED_PRICING_PATHS } from "./pricingLinks.js";
import { PORTFOLIO_PATH } from "./portfolioLinks.js";
import { sanityPostOverrides } from "./blogOverrides.js";
import {
  SITE_NAME,
  SITE_URL,
} from "../utils/constants.js";

// Single source of truth for the site origin (see utils/constants.js). Canonicals below are
// normalised to the www + trailing-slash form by setSeo(), whatever form is written here.
const BASE_URL = SITE_URL;

/**
 * Centralized SEO Configuration for Static Savvy Media.
 * Maps every single public route to its unique SEO metadata object.
 */
export const seoConfig = {
  // Unlisted per-country pricing pages: noindex,nofollow (also X-Robots-Tag in vercel.json).
  ...Object.fromEntries(PRICING_COUNTRIES.map((c) => {
    const path = UNLISTED_PRICING_PATHS[c.key];
    const title = `${c.label} Plans & Pricing (${c.currency}) | Static Savvy Media`;
    const description = `Your Static Savvy Media proposal for ${c.label}: SEO & Google Business Profile, websites, social media and lead generation plans in ${c.currency}. No lock-in, 4.9★ from 106 Google reviews.`;
    return [path.replace(/\/$/, ""), { title, slug: path.replace(/^\/|\/$/g, ""), seo: { title, description, canonical: `${BASE_URL}${path}`, ogTitle: title, ogDescription: description, robots: "noindex,nofollow" } }];
  })),
  // Private client portfolio: noindex,nofollow (also X-Robots-Tag in vercel.json), shared only on request.
  [PORTFOLIO_PATH.replace(/\/$/, "")]: (() => {
    const title = "Client Portfolio: Brands We've Grown | Static Savvy Media";
    const description = "Google Business Profile, SEO and digital marketing clients of Static Savvy Media across Tamil Nadu and Kerala, with real ratings and dated ranking snapshots.";
    return { title, slug: PORTFOLIO_PATH.replace(/^\/|\/$/g, ""), seo: { title, description, canonical: `${BASE_URL}${PORTFOLIO_PATH}`, ogTitle: title, ogDescription: description, robots: "noindex,nofollow" } };
  })(),
  ...Object.fromEntries(serviceLandings.map((sv) => [`/services/${sv.slug}`, { title: sv.title, slug: `services/${sv.slug}`, seo: { title: sv.title, description: sv.description, canonical: `${BASE_URL}/services/${sv.slug}/`, ogTitle: sv.title, ogDescription: sv.description, robots: "index,follow" } }])),
  ...Object.fromEntries(cityPages.map((c) => [`/locations/${c.slug}`, { title: c.title, slug: `locations/${c.slug}`, seo: { title: c.title, description: c.description, canonical: `${BASE_URL}/locations/${c.slug}/`, ogTitle: c.title, ogDescription: c.description, ...(c.ogImage ? { ogImage: `${BASE_URL}${c.ogImage}` } : {}), robots: "index,follow" } }])),
  ...Object.fromEntries(Object.entries(sanityPostOverrides).filter(([, o]) => o.seoTitle).map(([slug, o]) => [`/blog/${slug}`, { title: o.seoTitle, slug: `blog/${slug}`, seo: { title: o.seoTitle, description: o.seoDescription, canonical: `${BASE_URL}/blog/${slug}/`, ogTitle: o.seoTitle, ogDescription: o.seoDescription, robots: "index,follow" } }])),
  ...Object.fromEntries(newBlogPosts.map((p) => [`/blog/${p.slug}`, { title: p.title, slug: `blog/${p.slug}`, seo: { title: p.title, description: p.description, canonical: `${BASE_URL}/blog/${p.slug}/`, ogTitle: p.title, ogDescription: p.description, ogImage: `${BASE_URL}/og/blog/${p.slug}.jpg`, robots: "index,follow" } }])),
  "/": {
    title:
      "Static Savvy Media | Digital Growth, SEO & AI Search Agency",
    slug: "",
    seo: {
      title:
        "Static Savvy Media | Digital Growth, SEO & AI Search Agency",
      description:
        "Local understanding, global execution: SEO, AI search, ads and websites since 2021. Offices in Madurai (HQ), Thoothukudi and Rawang. 4.9★, 106 Google reviews.",
      canonical: `${BASE_URL}/`,
      focusKeyword: "static savvy media",
      ogTitle:
        "Static Savvy Media | Digital Growth, SEO & AI Search Agency",
      ogDescription:
        "Local understanding, global execution: SEO, AI search, ads and websites since 2021. Offices in Madurai (HQ), Thoothukudi and Rawang. 4.9★, 106 Google reviews.",
      ogImage: `${BASE_URL}/og/heroimage.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: BASE_URL,
      },
      robots: "index,follow",
    },
  },
  "/free-visibility-checklist": {
    title: "Free Local Visibility Checklist: Google, Maps & AI (2026)",
    slug: "free-visibility-checklist",
    seo: {
      title: "Free Local Visibility Checklist: Google, Maps & AI (2026)",
      description:
        "Free 2026 checklist to get found on Google Search, Google Maps and AI answers (ChatGPT, Gemini, Perplexity). 22 practical checks for local businesses.",
      canonical: `${BASE_URL}/free-visibility-checklist/`,
      ogTitle: "Free Local Visibility Checklist: Google, Maps & AI (2026)",
      ogDescription:
        "Free 2026 checklist to get found on Google Search, Google Maps and AI answers (ChatGPT, Gemini, Perplexity). 22 practical checks for local businesses.",
      robots: "index,follow",
    },
  },
  "/about": {
    title: "About Static Savvy Media: Madurai Agency Since 2021",
    slug: "about",
    seo: {
      title: "About Static Savvy Media: Madurai Agency Since 2021",
      description:
        "Meet the Madurai digital marketing agency founded by Deepan Kanz in 2021, rated 4.9★ from 106 Google reviews, with offices in Madurai, Thoothukudi and Rawang (Malaysia).",
      canonical: `${BASE_URL}/about`,
      focusKeyword: "about static savvy media",
      ogTitle: "About Static Savvy Media: Madurai Agency Since 2021",
      ogDescription:
        "Meet the Madurai digital marketing agency founded by Deepan Kanz in 2021, rated 4.9★ from 106 Google reviews, with offices in Madurai, Thoothukudi and Rawang (Malaysia).",
      ogImage: `${BASE_URL}/og/about-about.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${BASE_URL}/about`,
      },
      robots: "index,follow",
    },
  },
  "/about/deepan-kanz": {
    title: "Deepan Kanz — Founder & Lead Strategist | Static Savvy Media",
    slug: "about/deepan-kanz",
    seo: {
      title: "Deepan Kanz — Founder & Lead Strategist | Static Savvy Media",
      description:
        "Meet Deepan Kanz, Founder & Digital Growth Strategist at Static Savvy Media, specializing in SEO, GEO/AEO, and AI marketing solutions.",
      canonical: `${BASE_URL}/about/deepan-kanz`,
      focusKeyword: "Deepan Kanz digital marketing",
      ogTitle: "Deepan Kanz — Founder & Lead Strategist | Static Savvy Media",
      ogDescription:
        "Meet Deepan Kanz, Founder & Digital Growth Strategist at Static Savvy Media.",
      ogImage: `${BASE_URL}/og/about-deepanfounder.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${BASE_URL}/about/deepan-kanz/#person`,
        name: "Deepan Kanz",
        jobTitle: "Founder",
        image: `${BASE_URL}/images/deepan-kanz-founder.webp`,
        url: `${BASE_URL}/about/deepan-kanz/`,
        sameAs: ["https://www.linkedin.com/in/deepankanz/", "https://www.instagram.com/deepankanz", "https://www.facebook.com/deepankanz", "https://x.com/deepankanz"],
        worksFor: { "@type": "Organization", "@id": `${BASE_URL}/#organization`, name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/about/reviews": {
    title: "Client Reviews & Testimonials | Static Savvy Media",
    slug: "about/reviews",
    seo: {
      title: "Client Reviews & Testimonials | Static Savvy Media",
      description:
        "Read client reviews, feedback, and success stories from businesses in Madurai, Thoothukudi, and Malaysia who grew with Static Savvy Media.",
      canonical: `${BASE_URL}/about/reviews`,
      focusKeyword: "digital marketing agency reviews",
      ogTitle: "Client Reviews & Testimonials | Static Savvy Media",
      ogDescription:
        "Read client reviews and success stories from businesses that grew with Static Savvy Media.",
      ogImage: `${BASE_URL}/og/about-about.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${BASE_URL}/about/reviews`,
      },
      robots: "index,follow",
    },
  },
  "/services": {
    title:
      "Digital Marketing Services: SEO, GEO & Ads | Static Savvy",
    slug: "services",
    seo: {
      title:
        "Digital Marketing Services: SEO, GEO & Ads | Static Savvy",
      description:
        "Explore our digital marketing services: SEO, Generative Engine Optimization, Local SEO, Google Ads, Social Media, Web Development, and AI Automation.",
      canonical: `${BASE_URL}/services`,
      focusKeyword: "digital marketing services",
      ogTitle:
        "Digital Marketing Services: SEO, GEO & Ads | Static Savvy",
      ogDescription:
        "Explore our digital marketing services: SEO, GEO/AEO, Local SEO, Google Ads, Social Media, Web Development, and AI Automation.",
      ogImage: `${BASE_URL}/og/services-services.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing Services",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/seo": {
    title: "SEO Services for India & Malaysia | Static Savvy Media",
    slug: "services/seo",
    seo: {
      title: "SEO Services for India & Malaysia | Static Savvy Media",
      description:
        "SEO services for businesses across India, Malaysia, Singapore & the UAE: technical SEO, keywords, content and AI search (GEO/AEO), reported monthly from GSC.",
      canonical: `${BASE_URL}/services/seo`,
      focusKeyword: "SEO services",
      ogTitle: "SEO Services for India & Malaysia | Static Savvy Media",
      ogDescription:
        "Drive sustainable organic growth with technical SEO, keyword strategy, high-intent content, and link building.",
      ogImage: `${BASE_URL}/og/services-01seo.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "SEO Services",
        serviceType: "Search Engine Optimization",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/geo-aeo-ai-search": {
    title: "GEO & AEO Services: AI Search Optimisation | Static Savvy",
    slug: "services/geo-aeo-ai-search",
    seo: {
      title: "GEO & AEO Services: AI Search Optimisation | Static Savvy",
      description:
        "Optimize your business to get cited by ChatGPT, Perplexity, Claude, and Google AI Overviews with Generative & Answer Engine Optimization.",
      canonical: `${BASE_URL}/services/geo-aeo-ai-search`,
      focusKeyword: "GEO AEO services",
      ogTitle:
        "GEO & AEO Services: AI Search Optimisation | Static Savvy",
      ogDescription:
        "Optimize your business to get cited by ChatGPT, Perplexity, Claude, and Google AI Overviews.",
      ogImage: `${BASE_URL}/og/services-02geoaeo.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Generative Engine Optimization",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/local-seo": {
    title:
      "Local SEO & Google Business Profile Services | Static Savvy",
    slug: "services/local-seo",
    seo: {
      title:
        "Local SEO & Google Business Profile Services | Static Savvy",
      description:
        "Improve your visibility in Google Maps and high-intent local searches in your city with Local SEO and citation management.",
      canonical: `${BASE_URL}/services/local-seo`,
      focusKeyword: "local SEO services",
      ogTitle:
        "Local SEO & Google Business Profile Services | Static Savvy",
      ogDescription:
        "Improve your visibility in Google Maps and local searches in your city with Local SEO.",
      ogImage: `${BASE_URL}/og/services-03localseo.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Local SEO Services",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/google-ads": {
    title: "Google Ads & PPC Management Services | Static Savvy Media",
    slug: "services/google-ads",
    seo: {
      title: "Google Ads & PPC Management Services | Static Savvy Media",
      description:
        "Maximize ROI with targeted Google Search, Display, Shopping, and YouTube ad campaigns optimized for high-converting leads.",
      canonical: `${BASE_URL}/services/google-ads`,
      focusKeyword: "Google Ads management",
      ogTitle: "Google Ads & PPC Management Services | Static Savvy Media",
      ogDescription:
        "Maximize ROI with targeted Google Search, Display, Shopping, and YouTube ad campaigns.",
      ogImage: `${BASE_URL}/og/services-04googleads.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Google Ads Management",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/social-media-marketing": {
    title:
      "Social Media Marketing Services | Static Savvy Media",
    slug: "services/social-media-marketing",
    seo: {
      title:
        "Social Media Marketing Services | Static Savvy Media",
      description:
        "Social media marketing services for businesses in Tamil Nadu and Malaysia: Instagram, Facebook, YouTube and LinkedIn content plus Meta ads.",
      canonical: `${BASE_URL}/services/social-media-marketing`,
      focusKeyword: "social media marketing madurai",
      ogTitle:
        "Social Media Marketing Services | Static Savvy Media",
      ogDescription:
        "Social media marketing services for businesses in Tamil Nadu and Malaysia: Instagram, Facebook, YouTube and LinkedIn content plus Meta ads.",
      ogImage: `${BASE_URL}/og/services-05socialmediamarketing.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Social Media Marketing",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/website-design-development": {
    title: "Website Design & Development Services | Static Savvy Media",
    slug: "services/website-design-development",
    seo: {
      title: "Website Design & Development Services | Static Savvy Media",
      description:
        "Fast, mobile-responsive, conversion-optimized websites built with modern UI/UX, SEO best practices, and lightning-fast page speeds.",
      canonical: `${BASE_URL}/services/website-design-development`,
      focusKeyword: "website design and development",
      ogTitle: "Website Design & Development Services | Static Savvy Media",
      ogDescription:
        "Fast, mobile-responsive, conversion-optimized websites built with modern UI/UX and SEO best practices.",
      ogImage: `${BASE_URL}/og/services-06website.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Website Design & Development",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/ai-business-automation": {
    title: "AI Business Automation Services | Static Savvy Media",
    slug: "services/ai-business-automation",
    seo: {
      title: "AI Business Automation Services | Static Savvy Media",
      description:
        "Streamline operations, automate lead nurture workflows, and deploy intelligent AI chatbots tailored for growing businesses.",
      canonical: `${BASE_URL}/services/ai-business-automation`,
      focusKeyword: "AI business automation",
      ogTitle: "AI Business Automation Services | Static Savvy Media",
      ogDescription:
        "Streamline operations, automate lead nurture workflows, and deploy intelligent AI chatbots.",
      ogImage: `${BASE_URL}/og/services-07aibusiness.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI Business Automation",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/corporate-photography-video": {
    title: "Corporate Photography & Video Production | Static Savvy",
    slug: "services/corporate-photography-video",
    seo: {
      title: "Corporate Photography & Video Production | Static Savvy",
      description:
        "High-quality corporate video production, brand shoots, and commercial photography that build trust and elevate brand positioning.",
      canonical: `${BASE_URL}/services/corporate-photography-video`,
      focusKeyword: "corporate photography and video",
      ogTitle: "Corporate Photography & Video Production | Static Savvy",
      ogDescription:
        "High-quality corporate video production, brand shoots, and commercial photography.",
      ogImage: `${BASE_URL}/og/services-09corporate.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Corporate Photography & Video",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/ai-video-creation": {
    title: "AI Video Creation Services | Static Savvy Media",
    slug: "services/ai-video-creation",
    seo: {
      title: "AI Video Creation Services | Static Savvy Media",
      description:
        "Create high-engaging promotional and educational videos at scale using state-of-the-art AI video creation technology.",
      canonical: `${BASE_URL}/services/ai-video-creation`,
      focusKeyword: "AI video creation",
      ogTitle: "AI Video Creation Services | Static Savvy Media",
      ogDescription:
        "Create high-engaging promotional and educational videos at scale using AI video creation technology.",
      ogImage: `${BASE_URL}/og/services-08aivideo.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI Video Creation",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/services/product-photography-creative-design": {
    title: "Product Photography & Creative Design | Static Savvy Media",
    slug: "services/product-photography-creative-design",
    seo: {
      title: "Product Photography & Creative Design | Static Savvy Media",
      description:
        "E-commerce product photography, lifestyle visuals, and graphic design that capture attention and drive sales conversions.",
      canonical: `${BASE_URL}/services/product-photography-creative-design`,
      focusKeyword: "product photography creative design",
      ogTitle: "Product Photography & Creative Design | Static Savvy Media",
      ogDescription:
        "E-commerce product photography, lifestyle visuals, and graphic design that capture attention.",
      ogImage: `${BASE_URL}/og/services-10product.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Product Photography & Creative Design",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },

  // Service Location Pages
  "/services/seo/madurai": {
    title: "SEO Company & Agency in Madurai | Static Savvy Media",
    slug: "services/seo/madurai",
    seo: {
      title: "SEO Company & Agency in Madurai | Static Savvy Media",
      description:
        "SEO company in Madurai for technical, on-page and content SEO that turns Google searches into enquiries. 4.9★ from 106 Google reviews. WhatsApp +91 99440 40345.",
      canonical: `${BASE_URL}/services/seo/madurai`,
      focusKeyword: "SEO company in Madurai",
      ogTitle: "SEO Company & Agency in Madurai | Static Savvy Media",
      ogDescription:
        "SEO company in Madurai for technical, on-page and content SEO that turns Google searches into enquiries. 4.9★ from 106 Google reviews. WhatsApp +91 99440 40345.",
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} - SEO Agency Madurai`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Madurai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/services/seo/thoothukudi": {
    title: "SEO Company Thoothukudi (Tuticorin) | Static Savvy",
    slug: "services/seo/thoothukudi",
    seo: {
      title: "SEO Company Thoothukudi (Tuticorin) | Static Savvy",
      description:
        "Boost search rankings and generate qualified organic leads for maritime, port, industrial, and local businesses in Thoothukudi.",
      canonical: `${BASE_URL}/services/seo/thoothukudi`,
      focusKeyword: "SEO services Thoothukudi",
      ogTitle: "SEO Company Thoothukudi (Tuticorin) | Static Savvy",
      ogDescription:
        "Boost search rankings and generate qualified organic leads for businesses in Thoothukudi.",
      ogImage: `${BASE_URL}/og/locations-03thoothukudi.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} - SEO Services Thoothukudi`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thoothukudi",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/services/seo/malaysia": {
    title:
      "SEO Malaysia: SEO Services & Agency for SMEs | Static Savvy",
    slug: "services/seo/malaysia",
    seo: {
      title:
        "SEO Malaysia: SEO Services & Agency for SMEs | Static Savvy",
      description:
        "SEO Malaysia for SMEs: technical SEO, English and Bahasa content, and AI-search visibility on google.com.my. Rawang office, MYR quotes, no lock-in. Free audit.",
      canonical: `${BASE_URL}/services/seo/malaysia`,
      focusKeyword: "SEO Malaysia",
      ogTitle:
        "SEO Malaysia: SEO Services & Agency for SMEs | Static Savvy",
      ogDescription:
        "SEO services in Malaysia for businesses seeking stronger Google visibility and organic search rankings.",
      ogImage: `${BASE_URL}/og/locations-02malaysia.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${SITE_NAME} - SEO Malaysia`,
        provider: { "@id": `${BASE_URL}/locations/madurai/#localbusiness` },
        areaServed: { "@type": "Country", name: "Malaysia" },
      },
      robots: "index,follow",
    },
  },
  "/services/website-design-development/madurai": {
    title: "Website Design Company in Madurai | Web Development",
    slug: "services/website-design-development/madurai",
    seo: {
      title: "Website Design Company in Madurai | Web Development",
      description:
        "Website design company in Madurai and web development for business, WordPress and e-commerce sites, since 2021. 4.9★ from 106 Google reviews.",
      canonical: `${BASE_URL}/services/website-design-development/madurai`,
      focusKeyword: "website development company in Madurai",
      ogTitle: "Website Design Company in Madurai | Web Development",
      ogDescription: "Fast, mobile-first, SEO-ready websites for Madurai businesses.",
      ogImage: `${BASE_URL}/og/services-06website.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Website Design & Development in Madurai",
        serviceType: "Website design and development",
        provider: { "@type": "Organization", name: SITE_NAME },
        areaServed: { "@type": "City", name: "Madurai" },
      },
      robots: "index,follow",
    },
  },
  "/services/local-seo/madurai": {
    title: "Local SEO & Google Business Profile in Madurai",
    slug: "services/local-seo/madurai",
    seo: {
      title: "Local SEO & Google Business Profile in Madurai",
      description:
        "Local SEO in Madurai for Google Business Profile, Google Maps and near-me searches. Citations and reviews. 4.9★ from 106 Google reviews.",
      canonical: `${BASE_URL}/services/local-seo/madurai`,
      focusKeyword: "local SEO Madurai",
      ogTitle:
        "Local SEO & Google Business Profile in Madurai",
      ogDescription:
        "Local SEO in Madurai for Google Business Profile, Google Maps and near-me searches. Citations and reviews. 4.9★ from 106 Google reviews.",
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Local SEO Services in Madurai",
        serviceType: "Local SEO",
        provider: { "@type": "Organization", name: SITE_NAME },
        areaServed: { "@type": "City", name: "Madurai" },
      },
      robots: "index,follow",
    },
  },
  "/services/local-seo/thoothukudi": {
    title: "Local SEO Services Thoothukudi | Static Savvy Media",
    slug: "services/local-seo/thoothukudi",
    seo: {
      title: "Local SEO Services Thoothukudi | Static Savvy Media",
      description:
        "Attract local customers in Thoothukudi with targeted Google Business Profile optimization, local citations, and geo-targeted keywords.",
      canonical: `${BASE_URL}/services/local-seo/thoothukudi`,
      focusKeyword: "local SEO Thoothukudi",
      ogTitle: "Local SEO Services Thoothukudi | Static Savvy Media",
      ogDescription:
        "Attract local customers in Thoothukudi with targeted Google Business Profile optimization.",
      ogImage: `${BASE_URL}/og/locations-03thoothukudi.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} - Local SEO Thoothukudi`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thoothukudi",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/services/local-seo/malaysia": {
    title:
      "Local SEO Malaysia: Google Maps SEO Agency | Static Savvy",
    slug: "services/local-seo/malaysia",
    seo: {
      title:
        "Local SEO Malaysia: Google Maps SEO Agency | Static Savvy",
      description:
        "Local SEO Malaysia for SMEs: Google Business Profile, Google Maps ranking, reviews and citations. Office in Rawang, Selangor. Free local audit, MYR quotes.",
      canonical: `${BASE_URL}/services/local-seo/malaysia`,
      focusKeyword: "local SEO Malaysia",
      ogTitle: "Local SEO Malaysia | Static Savvy Media",
      ogDescription:
        "Help Malaysian SMEs capture high-intent local buyers across Kuala Lumpur, Rawang, and Selangor.",
      ogImage: `${BASE_URL}/og/locations-02malaysia.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${SITE_NAME} - Local SEO Malaysia`,
        provider: { "@id": `${BASE_URL}/locations/madurai/#localbusiness` },
        areaServed: { "@type": "Country", name: "Malaysia" },
      },
      robots: "index,follow",
    },
  },
  "/services/geo-aeo-ai-search/madurai": {
    title:
      "GEO & AEO Services in Madurai: AI Search Optimisation",
    slug: "services/geo-aeo-ai-search/madurai",
    seo: {
      title:
        "GEO & AEO Services in Madurai: AI Search Optimisation",
      description:
        "Get your Madurai business cited by ChatGPT, Perplexity, and Google AI Overviews with cutting-edge GEO/AEO optimization.",
      canonical: `${BASE_URL}/services/geo-aeo-ai-search/madurai`,
      focusKeyword: "GEO AEO Madurai",
      ogTitle: "GEO & AEO Services Madurai | Static Savvy Media",
      ogDescription:
        "Get your Madurai business cited by ChatGPT, Perplexity, and Google AI Overviews.",
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} - GEO AEO Madurai`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Madurai",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/services/google-ads/thoothukudi": {
    title: "Google Ads Agency Thoothukudi | Static Savvy Media",
    slug: "services/google-ads/thoothukudi",
    seo: {
      title: "Google Ads Agency Thoothukudi | Static Savvy Media",
      description:
        "Targeted Google Search, Display, and Shopping PPC campaigns for businesses in Thoothukudi focused on high ROI and instant leads.",
      canonical: `${BASE_URL}/services/google-ads/thoothukudi`,
      focusKeyword: "Google Ads Thoothukudi",
      ogTitle: "Google Ads Agency Thoothukudi | Static Savvy Media",
      ogDescription:
        "Targeted Google Search, Display, and Shopping PPC campaigns for businesses in Thoothukudi.",
      ogImage: `${BASE_URL}/og/locations-03thoothukudi.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} - Google Ads Thoothukudi`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thoothukudi",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/services/ai-business-automation/malaysia": {
    title:
      "AI Business Automation Malaysia for SMEs | Static Savvy",
    slug: "services/ai-business-automation/malaysia",
    seo: {
      title:
        "AI Business Automation Malaysia for SMEs | Static Savvy",
      description:
        "Empower Malaysian SMEs with custom AI workflow automation, lead nurturing, and CRM integration for higher productivity.",
      canonical: `${BASE_URL}/services/ai-business-automation/malaysia`,
      focusKeyword: "AI business automation Malaysia",
      ogTitle: "AI Business Automation Malaysia | Static Savvy Media",
      ogDescription:
        "Empower Malaysian SMEs with custom AI workflow automation, lead nurturing, and CRM integration.",
      ogImage: `${BASE_URL}/og/locations-02malaysia.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${SITE_NAME} - AI Automation Malaysia`,
        provider: { "@id": `${BASE_URL}/locations/madurai/#localbusiness` },
        areaServed: { "@type": "Country", name: "Malaysia" },
      },
      robots: "index,follow",
    },
  },

  // Locations Hub & Pages
  "/locations": {
    title:
      "Locations We Serve: India, Malaysia, Singapore & UAE",
    slug: "locations",
    seo: {
      title:
        "Locations We Serve: India, Malaysia, Singapore & UAE",
      description:
        "Discover our service locations in Madurai (India), Thoothukudi (India), and Malaysia serving regional and international clients.",
      canonical: `${BASE_URL}/locations`,
      focusKeyword: "digital marketing locations",
      ogTitle:
        "Locations We Serve: India, Malaysia, Singapore & UAE",
      ogDescription:
        "Discover our service locations in Madurai, Thoothukudi, and Malaysia.",
      ogImage: `${BASE_URL}/og/locations-locationmain.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${BASE_URL}/locations`,
      },
      robots: "index,follow",
    },
  },
  "/locations/madurai": {
    title:
      "Best Digital Marketing Company in Madurai? 4.9★ Reviews",
    slug: "locations/madurai",
    seo: {
      title:
        "Best Digital Marketing Company in Madurai? 4.9★ Reviews",
      description:
        "Looking for the best digital marketing company in Madurai? See how Static Savvy Media (4.9★, 106 Google reviews) compares on SEO, Maps, ads and websites.",
      canonical: `${BASE_URL}/locations/madurai`,
      focusKeyword: "digital marketing agency madurai",
      ogTitle: "Best Digital Marketing Company in Madurai? 4.9★ Reviews",
      ogDescription:
        "Looking for the best digital marketing company in Madurai? See how Static Savvy Media (4.9★, 106 Google reviews) compares on SEO, Maps, ads and websites.",
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} Madurai`,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "2nd Floor, 4/3, Srinivasa Perumal Koil St, Kamarajar Salai",
          addressLocality: "Madurai",
          addressRegion: "Tamil Nadu",
          postalCode: "625009",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/locations/thoothukudi": {
    title: "Digital Marketing Thoothukudi (Tuticorin) | Static Savvy",
    slug: "locations/thoothukudi",
    seo: {
      title: "Digital Marketing Thoothukudi (Tuticorin) | Static Savvy",
      description:
        "Digital marketing agency and SEO company in Thoothukudi (Tuticorin) for port, marine, chemical and local businesses. Office on Peria Kadai St. Free audit.",
      canonical: `${BASE_URL}/locations/thoothukudi`,
      focusKeyword: "digital marketing agency Thoothukudi",
      ogTitle: "Digital Marketing Thoothukudi (Tuticorin) | Static Savvy",
      ogDescription:
        "Digital marketing agency serving port, maritime, logistics, and retail businesses in Thoothukudi.",
      ogImage: `${BASE_URL}/og/locations-03thoothukudi.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `${SITE_NAME} Thoothukudi`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "90, Peria Kadai St, Matha Koil",
          addressLocality: "Thoothukudi",
          addressRegion: "Tamil Nadu",
          postalCode: "628001",
          addressCountry: "IN",
        },
      },
      robots: "index,follow",
    },
  },
  "/locations/malaysia": {
    title:
      "Digital Marketing Agency Malaysia | Static Savvy Media",
    slug: "locations/malaysia",
    seo: {
      title:
        "Digital Marketing Agency Malaysia | Static Savvy Media",
      description:
        "Digital marketing agency for Malaysian SMEs with an office in Rawang, Selangor: SEO, Google Maps, AI search, Google Ads, social and websites.",
      canonical: `${BASE_URL}/locations/malaysia`,
      focusKeyword: "digital marketing agency Malaysia",
      ogTitle: "Digital Marketing Agency Malaysia | Static Savvy Media",
      ogDescription:
        "Empowering Malaysian SMEs across Kuala Lumpur, Rawang, and Selangor with SEO and AI automation.",
      ogImage: `${BASE_URL}/og/locations-02malaysia.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${SITE_NAME} Malaysia`,
        provider: { "@id": `${BASE_URL}/locations/madurai/#localbusiness` },
        areaServed: { "@type": "Country", name: "Malaysia" },
      },
      robots: "index,follow",
    },
  },

  // Industry Hub & Pages
  "/growth-audit": {
    title: "Free Business Growth Audit | Static Savvy Media, Madurai",
    slug: "growth-audit",
    seo: {
      title: "Free Business Growth Audit | Static Savvy Media, Madurai",
      description:
        "Request a free Business Growth Audit: website & SEO health, Google Business Profile, AI search presence, competitors and a prioritised 90-day plan.",
      canonical: `${BASE_URL}/growth-audit`,
      focusKeyword: "free growth audit",
      ogTitle: "Free Business Growth Audit | Static Savvy Media, Madurai",
      ogDescription:
        "Request a free Business Growth Audit: website & SEO health, Google Business Profile, AI search presence, competitors and a prioritised 90-day plan.",
      ogImage: `${BASE_URL}/og/industries-industriesmain.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Free Business Growth Audit | Static Savvy Media, Madurai",
        url: `${BASE_URL}/growth-audit`,
      },
      robots: "index,follow",
    },
  },
  "/solutions": {
    title: "Growth Solutions: SEO, AI Search & Ads | Static Savvy Media",
    slug: "solutions",
    seo: {
      title: "Growth Solutions: SEO, AI Search & Ads | Static Savvy Media",
      description:
        "Five growth solutions from Static Savvy Media, Madurai: SEO & content, AI search (GEO/AEO), Local SEO & Google Business Profile, Google Ads.",
      canonical: `${BASE_URL}/solutions`,
      focusKeyword: "digital marketing growth solutions",
      ogTitle: "Growth Solutions: SEO, AI Search & Ads | Static Savvy Media",
      ogDescription:
        "Five growth solutions from Static Savvy Media, Madurai: SEO & content, AI search (GEO/AEO), Local SEO & Google Business Profile, Google Ads.",
      ogImage: `${BASE_URL}/og/industries-industriesmain.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Growth Solutions: SEO, AI Search & Ads | Static Savvy Media",
        url: `${BASE_URL}/solutions`,
      },
      robots: "index,follow",
    },
  },
  "/industries": {
    title: "Digital Marketing by Industry | Static Savvy Media",
    slug: "industries",
    seo: {
      title: "Digital Marketing by Industry | Static Savvy Media",
      description:
        "Industry-focused digital marketing from our Madurai HQ for healthcare, real estate, manufacturing & B2B, education, hospitality, retail, textiles.",
      canonical: `${BASE_URL}/industries`,
      focusKeyword: "industry digital marketing",
      ogTitle: "Digital Marketing by Industry | Static Savvy Media",
      ogDescription:
        "Tailored digital marketing solutions for Retail, Healthcare, Education, Textiles, and Real Estate.",
      ogImage: `${BASE_URL}/og/industries-industriesmain.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${BASE_URL}/industries`,
      },
      robots: "index,follow",
    },
  },
  "/industries/manufacturing-b2b": {
    title: "Manufacturing & B2B Digital Marketing | Static Savvy Media",
    slug: "industries/manufacturing-b2b",
    seo: {
      title: "Manufacturing & B2B Digital Marketing | Static Savvy Media",
      description:
        "B2B SEO, Google Ads, AI search and websites for manufacturers, exporters and industrial suppliers in Madurai, Tamil Nadu and Malaysia.",
      canonical: `${BASE_URL}/industries/manufacturing-b2b`,
      focusKeyword: "digital marketing for manufacturing companies",
      ogTitle: "Manufacturing & B2B Digital Marketing | Static Savvy Media",
      ogDescription:
        "B2B SEO, Google Ads, AI search and websites for manufacturers, exporters and industrial suppliers in Madurai, Tamil Nadu and Malaysia.",
      ogImage: `${BASE_URL}/og/industries-06port.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Manufacturing & B2B Digital Marketing | Static Savvy Media",
        url: `${BASE_URL}/industries/manufacturing-b2b`,
      },
      robots: "index,follow",
    },
  },
  "/industries/retail-ecommerce": {
    title: "Digital Marketing for Retail & E-Commerce | Static Savvy",
    slug: "industries/retail-ecommerce",
    seo: {
      title: "Digital Marketing for Retail & E-Commerce | Static Savvy",
      description:
        "Drive online store sales and retail foot traffic with targeted SEO, Google Shopping Ads, social commerce, and conversion optimization.",
      canonical: `${BASE_URL}/industries/retail-ecommerce`,
      focusKeyword: "digital marketing for retail ecommerce",
      ogTitle: "Digital Marketing for Retail & E-Commerce | Static Savvy",
      ogDescription:
        "Drive online store sales and retail foot traffic with targeted SEO and Google Shopping Ads.",
      ogImage: `${BASE_URL}/og/industries-01retail.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Retail & E-Commerce",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/healthcare-clinics": {
    title: "Healthcare & Clinic Digital Marketing | Static Savvy Media",
    slug: "industries/healthcare-clinics",
    seo: {
      title: "Healthcare & Clinic Digital Marketing | Static Savvy Media",
      description:
        "Attract more patients for clinics, hospitals, and healthcare practices with compliant local SEO, Google Ads, and reputation management.",
      canonical: `${BASE_URL}/industries/healthcare-clinics`,
      focusKeyword: "digital marketing for healthcare clinics",
      ogTitle:
        "Healthcare & Clinic Digital Marketing | Static Savvy Media",
      ogDescription:
        "Attract more patients for clinics, hospitals, and healthcare practices with compliant local SEO.",
      ogImage: `${BASE_URL}/og/industries-02healthcare.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Healthcare",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/education-training": {
    title:
      "Digital Marketing for Schools & Colleges | Static Savvy",
    slug: "industries/education-training",
    seo: {
      title:
        "Digital Marketing for Schools & Colleges | Static Savvy",
      description:
        "Increase student enrollments for schools, colleges, and coaching centers with high-converting PPC campaigns and content strategy.",
      canonical: `${BASE_URL}/industries/education-training`,
      focusKeyword: "digital marketing for education institutes",
      ogTitle:
        "Digital Marketing for Schools & Colleges | Static Savvy",
      ogDescription:
        "Increase student enrollments for schools, colleges, and coaching centers.",
      ogImage: `${BASE_URL}/og/industries-03education.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Education",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/hospitality-hotels": {
    title: "Hotel & Hospitality Digital Marketing | Static Savvy Media",
    slug: "industries/hospitality-hotels",
    seo: {
      title: "Hotel & Hospitality Digital Marketing | Static Savvy Media",
      description:
        "Boost direct hotel bookings, restaurant visits, and event inquiries with localized search optimization and visual social campaigns.",
      canonical: `${BASE_URL}/industries/hospitality-hotels`,
      focusKeyword: "digital marketing for hotels hospitality",
      ogTitle:
        "Hotel & Hospitality Digital Marketing | Static Savvy Media",
      ogDescription:
        "Boost direct hotel bookings, restaurant visits, and event inquiries.",
      ogImage: `${BASE_URL}/og/industries-04hospital.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Hospitality",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/textiles-madurai": {
    title:
      "Textile Digital Marketing in Madurai | Static Savvy Media",
    slug: "industries/textiles-madurai",
    seo: {
      title:
        "Textile Digital Marketing in Madurai | Static Savvy Media",
      description:
        "Specialized SEO, B2B digital marketing, and international client acquisition strategies for Madurai's textile manufacturers and exporters.",
      canonical: `${BASE_URL}/industries/textiles-madurai`,
      focusKeyword: "digital marketing for textile industry",
      ogTitle:
        "Textile Digital Marketing in Madurai | Static Savvy Media",
      ogDescription:
        "Specialized SEO and B2B digital marketing for Madurai's textile manufacturers.",
      ogImage: `${BASE_URL}/og/industries-05textile.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Textile Industry",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/port-marine-industrial-thoothukudi": {
    title:
      "Port & Industrial Marketing in Thoothukudi | Static Savvy",
    slug: "industries/port-marine-industrial-thoothukudi",
    seo: {
      title:
        "Port & Industrial Marketing in Thoothukudi | Static Savvy",
      description:
        "B2B lead generation, search visibility, and corporate branding for maritime, port, and industrial enterprises in Thoothukudi.",
      canonical: `${BASE_URL}/industries/port-marine-industrial-thoothukudi`,
      focusKeyword: "digital marketing for port marine industrial",
      ogTitle:
        "Digital Marketing for Port & Industrial Businesses Thoothukudi | Static Savvy Media",
      ogDescription:
        "B2B lead generation and corporate branding for maritime and port enterprises.",
      ogImage: `${BASE_URL}/og/industries-06port.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Port & Marine",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/smes-malaysia-grant-eligible": {
    title:
      "Digital Marketing for Malaysian SMEs | Static Savvy Media",
    slug: "industries/smes-malaysia-grant-eligible",
    seo: {
      title:
        "Digital Marketing for Malaysian SMEs | Static Savvy Media",
      description:
        "Help Malaysian SMEs leverage digital grants with high-growth SEO, GEO/AEO, AI automation, and conversion-focused web design.",
      canonical: `${BASE_URL}/industries/smes-malaysia-grant-eligible`,
      focusKeyword: "digital marketing for Malaysian SMEs",
      ogTitle:
        "Digital Marketing for Malaysian SMEs | Static Savvy Media",
      ogDescription:
        "Help Malaysian SMEs leverage digital grants with high-growth SEO and AI automation.",
      ogImage: `${BASE_URL}/og/industries-07sme.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Malaysian SMEs",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },
  "/industries/real-estate-builders": {
    title: "Real Estate & Builder Digital Marketing | Static Savvy Media",
    slug: "industries/real-estate-builders",
    seo: {
      title:
        "Real Estate & Builder Digital Marketing | Static Savvy Media",
      description:
        "Generate high-quality buyer leads for real estate developers, builders, and property agents through search ads and social campaigns.",
      canonical: `${BASE_URL}/industries/real-estate-builders`,
      focusKeyword: "digital marketing for real estate",
      ogTitle:
        "Real Estate & Builder Digital Marketing | Static Savvy Media",
      ogDescription:
        "Generate high-quality buyer leads for real estate developers and builders.",
      ogImage: `${BASE_URL}/og/industries-08realestate.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Digital Marketing for Real Estate",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
      robots: "index,follow",
    },
  },

  // Case Studies
  "/case-studies": {
    title:
      "Client Work & Case Studies | Static Savvy Media",
    slug: "case-studies",
    seo: {
      title:
        "Client Work & Case Studies | Static Savvy Media",
      description:
        "Client work by Static Savvy Media: real SEO and Google Business Profile clients in Madurai and Coimbatore, the work we did and their Google ratings.",
      canonical: `${BASE_URL}/case-studies`,
      focusKeyword: "digital marketing case studies",
      ogTitle:
        "Client Work & Case Studies | Static Savvy Media",
      ogDescription:
        "Real SEO and Google Business Profile client work by Static Savvy Media, with Google ratings.",
      ogImage: `${BASE_URL}/og/casestudies-casestudiesmain.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Case Studies",
      },
      robots: "index,follow",
    },
  },
  "/case-studies/client-1": {
    title:
      "Case Study 1: B2B Industrial Growth & Lead Generation | Static Savvy Media",
    slug: "case-studies/client-1",
    seo: {
      title:
        "Case Study 1: B2B Industrial Growth & Lead Generation | Static Savvy Media",
      description:
        "How targeted SEO and technical optimization scaled qualified inbound B2B inquiries for an industrial enterprise.",
      canonical: `${BASE_URL}/case-studies/client-1`,
      focusKeyword: "B2B industrial SEO case study",
      ogTitle:
        "Case Study 1: B2B Industrial Growth & Lead Generation | Static Savvy Media",
      ogDescription:
        "How targeted SEO scaled qualified inbound B2B inquiries for an industrial enterprise.",
      ogImage: `${BASE_URL}/og/casestudies-01client.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Case Study 1: B2B Industrial Growth",
      },
      robots: "noindex,follow" /* placeholder until a real, approved case study is published */,
    },
  },
  "/case-studies/client-2": {
    title: "Case Study 2: GEO/AEO + SEO Approach | Static Savvy Media",
    slug: "case-studies/client-2",
    seo: {
      title: "Case Study 2: GEO/AEO + SEO Approach | Static Savvy Media",
      description:
        "How we approach GEO/AEO and SEO together: structure, content and measurement for AI and organic search visibility.",
      canonical: `${BASE_URL}/case-studies/client-2`,
      focusKeyword: "local SEO case study",
      ogTitle: "Case Study 2: GEO/AEO + SEO Approach | Static Savvy Media",
      ogDescription:
        "How we approach GEO/AEO and SEO together for AI and organic search visibility.",
      ogImage: `${BASE_URL}/og/casestudies-02client.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Case Study 2: GEO/AEO + SEO Approach",
      },
      robots: "noindex,follow" /* placeholder until a real, approved case study is published */,
    },
  },
  "/case-studies/client-3": {
    title:
      "Case Study 3: E-Commerce & Retail Sales Scaling | Static Savvy Media",
    slug: "case-studies/client-3",
    seo: {
      title:
        "Case Study 3: E-Commerce & Retail Sales Scaling | Static Savvy Media",
      description:
        "Scaling e-commerce revenue with combined Google Shopping ads, high-intent SEO, and conversion optimization.",
      canonical: `${BASE_URL}/case-studies/client-3`,
      focusKeyword: "ecommerce SEO case study",
      ogTitle:
        "Case Study 3: E-Commerce & Retail Sales Scaling | Static Savvy Media",
      ogDescription:
        "Scaling e-commerce revenue with combined Google Shopping ads and high-intent SEO.",
      ogImage: `${BASE_URL}/og/casestudies-03client.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Case Study 3: E-Commerce Sales Scaling",
      },
      robots: "noindex,follow" /* placeholder until a real, approved case study is published */,
    },
  },
  "/case-studies/client-4": {
    title: "Case Study 4: AI Search & GEO Citation Growth | Static Savvy Media",
    slug: "case-studies/client-4",
    seo: {
      title:
        "Case Study 4: AI Search & GEO Citation Growth | Static Savvy Media",
      description:
        "Getting cited by ChatGPT and Google AI Overviews to capture early-stage buyer intent for a tech SME.",
      canonical: `${BASE_URL}/case-studies/client-4`,
      focusKeyword: "GEO AI search case study",
      ogTitle:
        "Case Study 4: AI Search & GEO Citation Growth | Static Savvy Media",
      ogDescription:
        "Getting cited by ChatGPT and Google AI Overviews to capture buyer intent.",
      ogImage: `${BASE_URL}/og/casestudies-04client.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Case Study 4: AI Search Citation Growth",
      },
      robots: "noindex,follow" /* placeholder until a real, approved case study is published */,
    },
  },

  // Diwali 2026 Digital Surprise (3-9 Nov 2026 IST): create a firecracker wish, share on WhatsApp. No prices.
  "/diwali-2026": {
    title: "A Diwali surprise for you ✨ | Static Savvy Media",
    slug: "diwali-2026",
    seo: {
      title: "A Diwali surprise for you ✨ | Static Savvy Media",
      description:
        "Create a Diwali digital surprise: pick a firecracker, write your wish in English or Tamil, light it and share it on WhatsApp or as a video.",
      canonical: `${BASE_URL}/diwali-2026`,
      focusKeyword: "Diwali wishes surprise WhatsApp",
      ogTitle: "A Diwali surprise for you ✨",
      ogDescription:
        "Someone lit a firecracker for you. Open it, light the fuse and see your Diwali wish. Then create your own surprise.",
      ogImage: `${BASE_URL}/og/diwali-2026-surprise.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Diwali Digital Surprise by Static Savvy Media",
      },
      // Campaign ended 9 Nov 2026: page stays live for shared wish links, but out of the index and sitemap.
      robots: "noindex,follow",
    },
  },

  // Utility Pages
  "/contact": {
    title:
      "Contact Static Savvy Media | Madurai, Thoothukudi & Malaysia",
    slug: "contact",
    seo: {
      title:
        "Contact Static Savvy Media | Madurai, Thoothukudi & Malaysia",
      description:
        "Contact Static Savvy Media in Madurai, Thoothukudi, or Malaysia for a free digital marketing audit and growth consultation.",
      canonical: `${BASE_URL}/contact`,
      focusKeyword: "contact digital marketing agency",
      ogTitle:
        "Contact Static Savvy Media | Madurai, Thoothukudi & Malaysia",
      ogDescription:
        "Contact Static Savvy Media in Madurai, Thoothukudi, or Malaysia for a free digital marketing audit.",
      ogImage: `${BASE_URL}/og/contact.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Static Savvy Media",
      },
      robots: "index,follow",
    },
  },
  "/faq": {
    title: "Frequently Asked Questions (FAQ) | Static Savvy Media",
    slug: "faq",
    seo: {
      title: "Frequently Asked Questions (FAQ) | Static Savvy Media",
      description:
        "Answers to common questions about our SEO, GEO/AEO and Google Ads services: pricing, timelines, reporting, contracts and how we work with clients abroad.",
      canonical: `${BASE_URL}/faq`,
      focusKeyword: "digital marketing FAQ",
      ogTitle: "Frequently Asked Questions (FAQ) | Static Savvy Media",
      ogDescription:
        "Find answers to common questions about our SEO, GEO/AEO, Google Ads, quotes, and timelines.",
      ogImage: `${BASE_URL}/og/faq-faq.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        name: "Static Savvy Media FAQ",
      },
      robots: "index,follow",
    },
  },
  "/privacy-policy": {
    title: "Privacy Policy | Static Savvy Media",
    slug: "privacy-policy",
    seo: {
      title: "Privacy Policy | Static Savvy Media",
      description:
        "Read the official Privacy Policy for Static Savvy Media detailing data collection, privacy protection, and user rights.",
      canonical: `${BASE_URL}/privacy-policy`,
      focusKeyword: "privacy policy Static Savvy Media",
      ogTitle: "Privacy Policy | Static Savvy Media",
      ogDescription: "Read the official Privacy Policy for Static Savvy Media.",
      ogImage: `${BASE_URL}/og/heroimage.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Privacy Policy",
      },
      robots: "index,follow",
    },
  },
  "/terms": {
    title: "Terms & Conditions | Static Savvy Media",
    slug: "terms",
    seo: {
      title: "Terms & Conditions | Static Savvy Media",
      description:
        "The terms and conditions for using the Static Savvy Media website and our digital marketing services, including payments, deliverables and liability.",
      canonical: `${BASE_URL}/terms`,
      focusKeyword: "terms and conditions Static Savvy Media",
      ogTitle: "Terms & Conditions | Static Savvy Media",
      ogDescription:
        "Read the Terms & Conditions governing the use of Static Savvy Media's website.",
      ogImage: `${BASE_URL}/og/heroimage.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Terms & Conditions",
      },
      robots: "index,follow",
    },
  },
  "/sitemap": {
    title: "HTML Sitemap — All Pages & Navigation | Static Savvy Media",
    slug: "sitemap",
    seo: {
      title: "HTML Sitemap — All Pages & Navigation | Static Savvy Media",
      description:
        "View the complete HTML sitemap for Static Savvy Media, listing all services, locations, industries, case studies, and blog posts.",
      canonical: `${BASE_URL}/sitemap`,
      focusKeyword: "HTML sitemap Static Savvy Media",
      ogTitle: "HTML Sitemap | Static Savvy Media",
      ogDescription: "View the complete HTML sitemap for Static Savvy Media.",
      ogImage: `${BASE_URL}/og/heroimage.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "HTML Sitemap",
      },
      robots: "index,follow",
    },
  },

  // Blog Pages
  "/blog": {
    title: "Digital Marketing Blog: SEO, GEO & AEO Guides | Static Savvy",
    slug: "blog",
    seo: {
      title: "Digital Marketing Blog: SEO, GEO & AEO Guides | Static Savvy",
      description:
        "Stay ahead with actionable insights on SEO, Generative Engine Optimization (GEO), Local SEO, AI marketing, and PPC advertising.",
      canonical: `${BASE_URL}/blog`,
      focusKeyword: "digital marketing blog",
      ogTitle: "Digital Marketing Blog | Static Savvy Media",
      ogDescription:
        "Stay ahead with actionable insights on SEO, GEO/AEO, Local SEO, and AI marketing.",
      ogImage: `${BASE_URL}/og/blog-blog.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Static Savvy Media Blog",
      },
      robots: "index,follow",
    },
  },
  "/blog/seo": {
    title: "SEO Articles & Guides | Static Savvy Media Blog",
    slug: "blog/seo",
    seo: {
      title: "SEO Articles & Guides | Static Savvy Media Blog",
      description:
        "Expert articles and tutorials on technical SEO, link building, keyword research, and search ranking strategies.",
      canonical: `${BASE_URL}/blog/seo`,
      focusKeyword: "SEO blog guides",
      ogTitle: "SEO Articles & Guides | Static Savvy Media Blog",
      ogDescription:
        "Expert articles and tutorials on technical SEO, link building, and keyword research.",
      ogImage: `${BASE_URL}/og/blog-blog.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "SEO Blog Category",
      },
      robots: "index,follow",
    },
  },
  "/blog/geo-aeo": {
    title: "GEO & AEO AI Search Articles | Static Savvy Media Blog",
    slug: "blog/geo-aeo",
    seo: {
      title: "GEO & AEO AI Search Articles | Static Savvy Media Blog",
      description:
        "Learn how Generative Engine Optimization and Answer Engine Optimization are transforming digital search.",
      canonical: `${BASE_URL}/blog/geo-aeo`,
      focusKeyword: "GEO AEO blog",
      ogTitle: "GEO & AEO AI Search Articles | Static Savvy Media Blog",
      ogDescription:
        "Learn how Generative Engine Optimization and Answer Engine Optimization transform search.",
      ogImage: `${BASE_URL}/og/blog-blog.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "GEO & AEO Blog Category",
      },
      robots: "index,follow",
    },
  },
  "/blog/local-marketing": {
    title: "Local Marketing & Local SEO Guides | Static Savvy Media",
    slug: "blog/local-marketing",
    seo: {
      title: "Local Marketing & Local SEO Guides | Static Savvy Media",
      description:
        "Practical guides to local SEO, Google Business Profile and Google Maps ranking for businesses in Tamil Nadu, Malaysia, Singapore and the UAE.",
      canonical: `${BASE_URL}/blog/local-marketing`,
      focusKeyword: "local marketing blog",
      ogTitle: "Local Marketing & Local SEO Guides | Static Savvy Media",
      ogDescription:
        "Practical tips for local search and Google Business Profiles.",
      ogImage: `${BASE_URL}/og/blog-blog.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Local Marketing Blog Category",
      },
      robots: "index,follow",
    },
  },
  "/blog/what-is-generative-engine-optimization": {
    title:
      "What Is Generative Engine Optimization (GEO)? 2026 Guide",
    slug: "blog/what-is-generative-engine-optimization",
    seo: {
      title:
        "What Is Generative Engine Optimization (GEO)? 2026 Guide",
      description:
        "A complete guide to Generative Engine Optimization (GEO): how AI search engines like ChatGPT, Claude, and Gemini select sources.",
      canonical: `${BASE_URL}/blog/what-is-generative-engine-optimization`,
      focusKeyword: "what is Generative Engine Optimization",
      ogTitle:
        "What Is Generative Engine Optimization (GEO)? 2026 Guide",
      ogDescription:
        "A complete guide to Generative Engine Optimization (GEO): how AI search engines select sources.",
      ogImage: `${BASE_URL}/og/blog/what-is-generative-engine-optimization.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "What is Generative Engine Optimization (GEO)?",
      },
      robots: "index,follow",
    },
  },
  "/blog/what-is-answer-engine-optimization": {
    title:
      "What Is Answer Engine Optimization (AEO)? How to Do It",
    slug: "blog/what-is-answer-engine-optimization",
    seo: {
      title:
        "What Is Answer Engine Optimization (AEO)? How to Do It",
      description:
        "Answer engine optimization (AEO, or optimisation) gets your business cited in Google AI Overviews, ChatGPT and voice answers. Steps, examples and a checklist.",
      canonical: `${BASE_URL}/blog/what-is-answer-engine-optimization/`,
      focusKeyword: "answer engine optimization",
      ogTitle:
        "What Is Answer Engine Optimization (AEO)? How to Do It",
      ogDescription:
        "Answer engine optimization (AEO, or optimisation) gets your business cited in Google AI Overviews, ChatGPT and voice answers. Steps, examples and a checklist.",
      ogImage: `${BASE_URL}/og/blog/what-is-answer-engine-optimization.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "What is Answer Engine Optimization (AEO)?",
      },
      robots: "index,follow",
    },
  },
  "/blog/seo-agency-madurai-complete-guide": {
    title:
      "How to Choose an SEO Agency in Madurai (2026 Checklist)",
    slug: "blog/seo-agency-madurai-complete-guide",
    seo: {
      title:
        "How to Choose an SEO Agency in Madurai (2026 Checklist)",
      description:
        "How to choose an SEO agency in Madurai: deliverables, red flags, questions to ask, typical market cost ranges, local SEO vs website SEO.",
      canonical: `${BASE_URL}/blog/seo-agency-madurai-complete-guide/`,
      focusKeyword: "seo agency in madurai",
      ogTitle:
        "How to Choose an SEO Agency in Madurai (2026 Checklist)",
      ogDescription:
        "Madurai buyer checklist: what good SEO includes, red flags, cost ranges, local vs website SEO, and GEO/AEO questions to ask.",
      ogImage: `${BASE_URL}/og/blog/seo-agency-madurai-complete-guide.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "How to Choose an SEO Agency in Madurai (2026 Checklist)",
        dateModified: "2026-11-06",
      },
      robots: "index,follow",
    },
  },

  "/blog/digital-marketing-malaysia-sme-grant-guide": {
    title:
      "Malaysia SME Digital Grant 2026: MDEC & SMECorp Guide",
    slug: "blog/digital-marketing-malaysia-sme-grant-guide",
    seo: {
      title:
        "Malaysia SME Digital Grant 2026: MDEC & SMECorp Guide",
      description:
        "Everything Malaysian SMEs need to know about digital grant eligibility, SEO investments, and government digitization support.",
      canonical: `${BASE_URL}/blog/digital-marketing-malaysia-sme-grant-guide`,
      focusKeyword: "digital marketing Malaysia SME grant guide",
      ogTitle:
        "Digital Marketing Malaysia: SME Grant Eligibility & Strategy Guide",
      ogDescription:
        "Everything Malaysian SMEs need to know about digital grant eligibility and SEO investments.",
      ogImage: `${BASE_URL}/og/blog/digital-marketing-malaysia-sme-grant-guide.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline:
          "Digital Marketing Malaysia: SME Grant Eligibility & Strategy Guide",
      },
      robots: "index,follow",
    },
  },
  "/blog/local-seo-thoothukudi-businesses": {
    title:
      "Local SEO for Thoothukudi Businesses: 2026 Growth Guide",
    slug: "blog/local-seo-thoothukudi-businesses",
    seo: {
      title:
        "Local SEO for Thoothukudi Businesses: 2026 Growth Guide",
      description:
        "Practical steps for Thoothukudi enterprises to optimize Google Maps, attract nearby customers, and outrank local competitors.",
      canonical: `${BASE_URL}/blog/local-seo-thoothukudi-businesses`,
      focusKeyword: "local SEO Thoothukudi guide",
      ogTitle:
        "Local SEO for Thoothukudi Businesses: 2026 Growth Guide",
      ogDescription:
        "Practical steps for Thoothukudi enterprises to optimize Google Maps and outrank competitors.",
      ogImage: `${BASE_URL}/og/blog/local-seo-thoothukudi-businesses.jpg`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Local SEO Guide for Businesses in Thoothukudi",
      },
      robots: "index,follow",
    },
  },
  // Pages below set their own SEO in the page file; these entries mirror those values so the
  // prerendered HTML (scripts/seo/prerender-heads.mjs) carries the same title and description.
  "/services/google-ads/kuala-lumpur": {
    title: "Google Ads Agency Malaysia: KL PPC Management | Static Savvy",
    slug: "services/google-ads/kuala-lumpur",
    seo: {
      title: "Google Ads Agency Malaysia: KL PPC Management | Static Savvy",
      description:
        "Google Ads management for KL businesses: search, Performance Max & call campaigns built around enquiries and WhatsApp leads.",
      canonical: `${BASE_URL}/services/google-ads/kuala-lumpur`,
      ogImage: `${BASE_URL}/og/services-google-ads-kuala-lumpur.jpg`,
      robots: "index,follow",
    },
  },
  "/services/seo/kuala-lumpur": {
    title: "SEO Agency Kuala Lumpur: SEO Services for KL SMEs",
    slug: "services/seo/kuala-lumpur",
    seo: {
      title: "SEO Agency Kuala Lumpur: SEO Services for KL SMEs",
      description:
        "SEO agency in Kuala Lumpur for SMEs: SEO services that rank you on google.com.my and Google Maps across KL, in English and BM. Free review, no lock-in.",
      canonical: `${BASE_URL}/services/seo/kuala-lumpur`,
      ogImage: `${BASE_URL}/og/services-seo-kuala-lumpur.jpg`,
      robots: "index,follow",
    },
  },
  "/services/social-media-marketing/madurai": {
    title: "Facebook Marketing & Social Media Agency in Madurai",
    slug: "services/social-media-marketing/madurai",
    seo: {
      title: "Facebook Marketing & Social Media Agency in Madurai",
      description:
        "Facebook marketing and social media agency in Madurai: Instagram, YouTube and Meta ads, in Tamil and English. 4.9★ from 106 Google reviews.",
      canonical: `${BASE_URL}/services/social-media-marketing/madurai`,
      ogImage: `${BASE_URL}/og/services-05socialmediamarketing.jpg`,
      robots: "index,follow",
    },
  },
  "/services/advertising-agency/madurai": {
    title: "Advertising Agency Madurai: Google & Meta Ads | Static Savvy",
    slug: "services/advertising-agency/madurai",
    seo: {
      title: "Advertising Agency Madurai: Google & Meta Ads | Static Savvy",
      description:
        "Google Ads agency in Madurai for Search, Maps, YouTube, Meta and pay-per-click campaigns. Custom quotes. 4.9★ from 106 Google reviews.",
      canonical: `${BASE_URL}/services/advertising-agency/madurai`,
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      robots: "index,follow",
    },
  },
  "/services/social-media-marketing/malaysia": {
    title: "Social Media Marketing Malaysia for SMEs | Static Savvy",
    slug: "services/social-media-marketing/malaysia",
    seo: {
      title: "Social Media Marketing Malaysia for SMEs | Static Savvy",
      description:
        "Social media marketing for Malaysian SMEs: Facebook, Instagram, TikTok and WhatsApp campaigns in English and Bahasa Malaysia. Free review on WhatsApp.",
      canonical: `${BASE_URL}/services/social-media-marketing/malaysia`,
      ogTitle: "Social Media Marketing Malaysia for SMEs | Static Savvy",
      ogDescription:
        "Social media marketing for Malaysian SMEs: Facebook, Instagram, TikTok and WhatsApp campaigns in English and Bahasa Malaysia. Free review on WhatsApp.",
      ogImage: `${BASE_URL}/og/locations-02malaysia.jpg`,
      robots: "index,follow",
    },
  },
  "/services/seo/chennai": {
    title: "SEO Company in Chennai | SEO Services | Static Savvy Media",
    slug: "services/seo/chennai",
    seo: {
      title: "SEO Company in Chennai | SEO Services | Static Savvy Media",
      description:
        "SEO for Chennai businesses from our Madurai HQ: technical, on-page and local SEO plus AI search (GEO/AEO). Free review and custom quote on WhatsApp.",
      canonical: `${BASE_URL}/services/seo/chennai`,
      ogTitle: "SEO Company in Chennai | SEO Services | Static Savvy Media",
      ogDescription:
        "SEO for Chennai businesses from our Madurai HQ: technical, on-page and local SEO plus AI search (GEO/AEO). Free review and custom quote on WhatsApp.",
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      robots: "index,follow",
    },
  },
  "/locations/tamil-nadu": {
    title: "Digital Marketing Agency in Tamil Nadu | Static Savvy Media",
    slug: "locations/tamil-nadu",
    seo: {
      title: "Digital Marketing Agency in Tamil Nadu | Static Savvy Media",
      description:
        "Digital marketing agency in Tamil Nadu with offices in Madurai and Thoothukudi: SEO, Local SEO, Google Ads, social media and AI search.",
      canonical: `${BASE_URL}/locations/tamil-nadu`,
      ogImage: `${BASE_URL}/og/locations-01madurai.jpg`,
      robots: "index,follow",
    },
  },
  "/blog/top-digital-marketing-companies-in-madurai": {
    title: "Digital Marketing Companies in Madurai Compared (2026)",
    slug: "blog/top-digital-marketing-companies-in-madurai",
    seo: {
      title: "Digital Marketing Companies in Madurai Compared (2026)",
      description:
        "Madurai digital marketing companies compared (Nov 2026): services, focus, office areas and dated Google ratings for 14 agencies, plus how to choose.",
      canonical: `${BASE_URL}/blog/top-digital-marketing-companies-in-madurai`,
      ogImage: `${BASE_URL}/og/blog/top-digital-marketing-companies-in-madurai.jpg`,
      robots: "index,follow",
    },
  },
};

/**
 * Helper to get SEO config for any route path. Returns null when the path has no entry.
 */
export function getSeoForPath(pathname) {
  let normalizedPath = pathname || "/";
  if (normalizedPath.length > 1 && normalizedPath.endsWith("/")) {
    normalizedPath = normalizedPath.slice(0, -1);
  }
  // No homepage fallback: unknown paths (NotFound) and Sanity blog posts set their own SEO.
  // Falling back to '/' gave those pages the homepage title and canonical.
  return seoConfig[normalizedPath] || null;
}
