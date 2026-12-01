/**
 * Data-driven service pages (/services/<slug>/), rendered by src/templates/ServiceLandingTemplate.jsx.
 * Added 1 Dec 2026 for service gaps found in the SEO audit: Meta (Facebook & Instagram) ads and
 * WhatsApp marketing had blog posts but no service page.
 * Plain data only (no JSX): also loaded by Node at build time (seoConfig, ssrRoutes, prerender).
 * Same honesty rules as cityPages.js: no public prices, no client results we cannot verify.
 */

export const serviceLandings = [
  /* ================================ META ADS ================================ */
  {
    slug: 'meta-ads',
    updated: '2026-12-01',
    name: 'Meta Ads (Facebook & Instagram)',
    serviceType: 'Social media advertising',
    title: 'Meta Ads Agency: Facebook & Instagram Ads | Static Savvy',
    description: 'Facebook and Instagram ads managed for leads and sales: campaign setup, creatives, Pixel and Conversions API tracking and monthly reporting. Free review.',
    eyebrow: 'Service · Meta Ads',
    h1: 'Meta Ads Management: Facebook and Instagram Ads That Bring Enquiries',
    answer: 'Static Savvy Media plans, builds and manages Facebook and Instagram ad campaigns for small and medium businesses in Tamil Nadu, Malaysia, Singapore and the UAE. We set up tracking first (Meta Pixel, Conversions API and WhatsApp click tracking), write and design the ads, and report cost per real enquiry every month. Every plan is quoted after a free review.',
    intro: [
      'Meta ads work differently from Google Ads. On Google, people are already searching for what you sell. On Facebook and Instagram you interrupt someone scrolling, so the creative, the offer and the audience decide whether the money turns into enquiries or disappears.',
      'Most wasted ad spend we see comes from three things: no reliable tracking, boosting posts instead of running objective-based campaigns, and sending clicks to a page or chat that does not convert. We fix those before scaling a budget.',
    ],
    includes: [
      { title: 'Tracking before spending', text: 'Meta Pixel and Conversions API set up and tested, with WhatsApp clicks, calls and form submissions recorded as conversions, so campaigns optimise for enquiries, not likes.' },
      { title: 'Campaign structure', text: 'Lead, message and sales campaigns built around one clear objective each, with sensible audience tests instead of dozens of tiny ad sets.' },
      { title: 'Creative that stops the scroll', text: 'Static, carousel and short video ads written and designed for the feed, Stories and Reels, in English, Tamil or Bahasa Malaysia where your customers need it.' },
      { title: 'Click-to-WhatsApp ads', text: 'For businesses that sell in chat, ads open a WhatsApp conversation with a prefilled message, so the enquiry lands where your team already works.' },
      { title: 'Retargeting', text: 'People who visited your site, watched your videos or messaged you see follow-up ads, usually the cheapest enquiries in the account.' },
      { title: 'Monthly reporting', text: 'Spend, enquiries, cost per enquiry and what changed, from your own Meta Ads Manager. Ad spend is paid directly to Meta; the account stays yours.' },
    ],
    process: [
      { title: 'Free review', text: 'We look at your current ads (if any), tracking, landing pages and competitors’ ads in the Meta Ad Library.' },
      { title: 'Tracking and plan', text: 'Pixel and Conversions API, conversion events and a written plan with budget split, audiences and first creatives.' },
      { title: 'Launch and learn', text: 'Campaigns go live with a small test budget. We read the data weekly and cut what does not work.' },
      { title: 'Scale what works', text: 'Budget moves to the ads and audiences with the lowest cost per real enquiry, with new creative every month.' },
    ],
    fits: [
      'Clinics, salons and aesthetics businesses booking appointments',
      'Restaurants, cafés and retail with offers and events',
      'Real estate projects collecting site-visit leads',
      'Education and coaching centres filling batches',
      'E-commerce stores selling on their own website',
    ],
    faqs: [
      { question: 'How much should I spend on Facebook and Instagram ads?', answer: 'It depends on your market, offer and goals. Many small local businesses start with a modest daily test budget for 2 to 4 weeks to learn the cost per enquiry, then scale what works. Ad spend is paid directly to Meta and is separate from our management fee, which we quote after a free review.' },
      { question: 'Is boosting a post the same as running Meta ads?', answer: 'No. Boosting is a simplified option that optimises for engagement. Campaigns built in Ads Manager can optimise for leads, messages or purchases, use proper audiences and retargeting, and report cost per enquiry. That is where most of the improvement comes from.' },
      { question: 'Do you set up the Meta Pixel and Conversions API?', answer: 'Yes. Tracking is the first step of every engagement, so campaigns learn from real enquiries rather than clicks.' },
      { question: 'Can ads send people straight to WhatsApp?', answer: 'Yes. Click-to-WhatsApp ads open a chat with your business and a prefilled message. We track those chats as conversions so we know which ads produce them.' },
      { question: 'Should I run Meta ads or Google Ads?', answer: 'Google Ads captures people already searching for your service; Meta ads create demand and work well for visual offers, events and retargeting. Many businesses run both. We recommend the split after looking at your market and budget.' },
      { question: 'Who owns the ad account?', answer: 'You do. We work inside your Business Manager with the access you grant and you can remove it at any time.' },
      { question: 'Do you run ads in Tamil and Bahasa Malaysia?', answer: 'Yes. We write ads in English, Tamil and Bahasa Malaysia, and plan the language per audience.' },
    ],
    related: [
      { to: '/services/google-ads/', label: 'Google Ads management' },
      { to: '/services/social-media-marketing/', label: 'Social media marketing' },
      { to: '/services/whatsapp-marketing/', label: 'WhatsApp marketing & automation' },
      { to: '/blog/facebook-instagram-google-ads-agency-madurai/', label: 'Guide: Facebook, Instagram and Google Ads in Madurai' },
      { to: '/services/advertising-agency/madurai/', label: 'Advertising agency in Madurai' },
      { to: '/locations/malaysia/', label: 'Digital marketing in Malaysia' },
    ],
  },

  /* ============================== WHATSAPP MARKETING ============================== */
  {
    slug: 'whatsapp-marketing',
    updated: '2026-12-01',
    name: 'WhatsApp Marketing & Automation',
    serviceType: 'WhatsApp marketing',
    title: 'WhatsApp Marketing & Automation Services | Static Savvy',
    description: 'WhatsApp Business setup, catalogues, broadcast campaigns, click-to-WhatsApp ads and WhatsApp API automation for businesses in India, Malaysia and the UAE.',
    eyebrow: 'Service · WhatsApp',
    h1: 'WhatsApp Marketing and Automation for Businesses That Sell in Chat',
    answer: 'Static Savvy Media sets up and runs WhatsApp marketing for small and medium businesses: WhatsApp Business profiles and catalogues, opt-in broadcast campaigns, click-to-WhatsApp ads, and WhatsApp Business API automation for replies, follow-ups and reminders. It works for businesses in Tamil Nadu, Malaysia, Singapore and the UAE, where customers already prefer to chat. Every plan is quoted after a free review.',
    intro: [
      'In India, Malaysia and the Gulf, many customers would rather send a WhatsApp message than fill in a form or call. That makes WhatsApp the place where enquiries are won or lost: slow replies, missing prices or catalogues and no follow-up all cost sales.',
      'We treat WhatsApp as a sales channel. Every website page and ad leads into a tracked chat, common questions get instant answers, and leads that go quiet get a polite follow-up, all within WhatsApp’s rules on consent and messaging.',
    ],
    includes: [
      { title: 'WhatsApp Business setup', text: 'Business profile, hours, quick replies, greeting and away messages, labels for lead stages and a catalogue of your products or services.' },
      { title: 'Website and ad integration', text: 'One-tap WhatsApp buttons with prefilled messages on every page and click-to-WhatsApp ads on Meta, tracked as conversions in Google Analytics and Meta.' },
      { title: 'Broadcasts to opted-in customers', text: 'Offers, festival campaigns and updates sent only to people who agreed to hear from you, written to avoid spam reports and blocks.' },
      { title: 'WhatsApp Business API automation', text: 'For higher volumes: automated first replies, FAQ flows, appointment reminders and lead follow-ups through an official WhatsApp Business Platform provider, connected to your CRM or Google Sheets.' },
      { title: 'Lead tracking', text: 'Know which page, ad or campaign started each chat, so you can spend more where the enquiries come from.' },
      { title: 'Team playbook', text: 'Reply templates and a simple process so every enquiry gets a fast, consistent answer, in English, Tamil or Bahasa Malaysia.' },
    ],
    process: [
      { title: 'Free review', text: 'We message your business like a customer would and review your profile, replies, website buttons and ads.' },
      { title: 'Set up and connect', text: 'Profile, catalogue, quick replies, tracked buttons and, if needed, the WhatsApp Business API with a verified provider.' },
      { title: 'Automate the routine', text: 'Instant replies to common questions, reminders and follow-ups, with a person taking over whenever the chat needs one.' },
      { title: 'Campaigns and reporting', text: 'Monthly broadcast and ad campaigns, with chats, bookings and sales tracked back to their source.' },
    ],
    fits: [
      'Clinics and salons taking bookings by chat',
      'Retailers and textile shops selling from a catalogue',
      'Restaurants, caterers and cloud kitchens taking orders',
      'Real estate and education businesses following up leads',
      'Exporters and B2B suppliers answering enquiries from abroad',
    ],
    faqs: [
      { question: 'What is the difference between the WhatsApp Business app and the WhatsApp Business API?', answer: 'The free WhatsApp Business app suits small teams on one or a few phones. The WhatsApp Business API (WhatsApp Business Platform) suits higher volumes: several agents, automation, CRM connections and approved template messages. It is provided through official Business Solution Providers and has per-conversation charges set by Meta.' },
      { question: 'Can I send bulk WhatsApp messages to my customers?', answer: 'Only to people who have opted in to receive them, and through the approved methods: broadcast lists in the app or template messages through the API. Sending unsolicited bulk messages risks your number being restricted or banned, so we do not do it.' },
      { question: 'Can WhatsApp replies be automated?', answer: 'Yes. Greeting and away messages and quick replies work in the app. With the API we can add FAQ flows, appointment reminders and lead follow-ups, with a person able to take over at any point.' },
      { question: 'How do I track which ads and pages bring WhatsApp enquiries?', answer: 'Each button and ad uses a tracked link and a distinct prefilled message, recorded as an event in Google Analytics and Meta. Your monthly report shows chats by source.' },
      { question: 'Do you run click-to-WhatsApp ads?', answer: 'Yes, on Facebook and Instagram. They are often the lowest-cost way for local businesses to start conversations. See our Meta ads service for detail.' },
      { question: 'Does WhatsApp marketing work for businesses in Malaysia and the UAE?', answer: 'Yes. WhatsApp is a primary customer channel in both markets. We plan messages in English, Bahasa Malaysia or Tamil, and follow WhatsApp’s policies, which apply everywhere.' },
    ],
    related: [
      { to: '/services/meta-ads/', label: 'Meta ads (Facebook & Instagram)' },
      { to: '/services/ai-business-automation/', label: 'AI business automation' },
      { to: '/services/social-media-marketing/', label: 'Social media marketing' },
      { to: '/blog/whatsapp-marketing-madurai-businesses/', label: 'Guide: WhatsApp marketing for Madurai businesses' },
      { to: '/services/local-seo/', label: 'Local SEO & Google Business Profile' },
      { to: '/locations/', label: 'Locations we serve' },
    ],
  },
]

export const getServiceLanding = (slug) => serviceLandings.find((s) => s.slug === slug) || null
