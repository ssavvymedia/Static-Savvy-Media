/**
 * Code-side overrides for Sanity blog posts (title/H1, SEO title, meta description and a contextual
 * service-page link). Used where a CMS post competes with a service page for the same query; keeps
 * the change in the repo until the post is edited in Sanity. Plain data: also read by seoConfig.js
 * so the prerendered head matches.
 */
/**
 * Sanity posts merged into a stronger page on 1 Dec 2026 (they competed for the same query).
 * vercel.json 301s them (scripts/seo/legacy-redirects.csv); the blog list, sitemap and prerender skip them.
 * Unpublish them in Sanity Studio when convenient; this list keeps them hidden until then.
 */
export const MERGED_SANITY_SLUGS = [
  'what-is-geo-generative-engine-optimization-in-digital-marketing',
  'how-to-choose-the-right-digital-marketing-agency-in-madurai',
]

/* Local featured images for Sanity posts whose CMS image duplicated another post (5 Dec 2026).
 * `cover` replaces the hero/card image and is also the og:image + schema image. 1200x630 WebP + JPG in public/og/blog/. */
const cover = (slug, alt) => ({ src: `/og/blog/${slug}.webp`, jpg: `/og/blog/${slug}.jpg`, alt })

export const sanityPostOverrides = {
  /* Meta description trimmed to <=158 chars (title/H1 unchanged from the CMS). */
  'social-media-marketing-salons-aesthetics-madurai': {
    cover: cover('social-media-marketing-salons-aesthetics-madurai', 'Social media marketing for salons and aesthetics clinics in Madurai, Static Savvy Media'),
    title: 'Social Media Marketing Strategies for Salons & Aesthetics in Madurai',
    seoTitle: 'Social Media Marketing for Salons in Madurai | SSM',
    seoDescription: 'Social media marketing for salons and aesthetics clinics in Madurai: strategies to improve local visibility, attract customers and get more enquiries.',
  },
  'digital-marketing-service-costs-in-madurai-2026-pricing-guide': {
    title: 'Digital Marketing Service Costs in Madurai (2026 Pricing Guide)',
    seoTitle: 'Digital Marketing Costs in Madurai: 2026 Pricing Guide',
    seoDescription: 'Digital marketing service costs in Madurai for 2026: SEO, Google Maps, social media and web design cost tiers to help you plan your marketing budget.',
  },
  'seo-audit-services-madurai': {
    title: 'SEO Audit in Madurai: What a Website & Local Audit Checks',
    seoTitle: 'SEO Audit in Madurai: What a Website & Local Audit Checks',
    seoDescription:
      'What a proper SEO audit for a Madurai business covers: technical, content, local SEO and Google Business Profile, competitors and AI-search visibility.',
    callout: {
      text: 'An audit tells you what to fix. If you want a team to do the ongoing work afterwards, see our',
      to: '/services/seo/madurai/',
      label: 'SEO company in Madurai',
    },
  },
  'local-seo-guide-hardware-stores-retail-madurai': { cover: cover('local-seo-guide-hardware-stores-retail-madurai', 'Local SEO guide for hardware stores and retail shops in Madurai, Static Savvy Media') },
  /* Credited to the founder (byline + Person schema) instead of the company: E-E-A-T needs a named expert author. */
  'social-media-marketing-madurai-small-businesses': { author: 'Deepan Kanz' },
  'google-business-profile-checklist-madurai': { author: 'Deepan Kanz' },
  /* No publishedAt in Sanity: date of first publication (first _updatedAt). */
  'how-to-rank-in-ai-search': { author: 'Deepan Kanz', publishedAt: '2026-09-23' },
}

export function applySanityOverride(post) {
  if (!post) return post
  const slug = String(post.slug || '').replace(/^\/+|\/+$/g, '')
  const o = sanityPostOverrides[slug]
  return o ? { ...post, title: o.title || post.title, seoTitle: o.seoTitle || post.seoTitle, seoDescription: o.seoDescription || post.seoDescription, callout: o.callout || post.callout, cover: o.cover || post.cover, author: o.author || post.author, publishedAt: post.publishedAt || o.publishedAt } : post
}
