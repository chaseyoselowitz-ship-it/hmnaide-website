// Search and sharing details for every page, in one place. The build
// (vite.config.js) writes these into each page's <head>: title, description,
// canonical link, social preview tags and structured data (schema.org).
//
// Wording rule for now: coaching, training, strength, mobility and recovery.
// No physical therapy, treatment, rehab or clinical claims until that changes.

import { FIRST_VISIT, PLANS } from './prices.js'
import { EVENTS } from './events.js'
import { CONTACT_EMAIL } from './booking.js'

export const SITE = 'https://www.hmnaide.clinic'
const OG_IMAGE = `${SITE}/og.jpg`

export const PAGES = {
  'index.html': {
    path: '/',
    title: 'Strength, Mobility & Recovery Coaching in Boca Raton | HMN AIDE',
    description:
      '1:1 strength and mobility coaching in Boca Raton, Delray Beach and Davie, FL. Get back to training after injury, surgery or pregnancy. First visit $150.',
  },
  'pricing.html': {
    path: '/pricing',
    title: 'Pricing: Strength & Mobility Coaching | HMN AIDE',
    description:
      'Clear prices for 1:1 strength and mobility coaching in South Florida: a $150 first visit, then Weekly 30 ($499/mo), Weekly 60 ($899/mo) or $250 a visit.',
  },
  'events.html': {
    path: '/events',
    title: 'Mobility Workshops in South Florida | HMN AIDE',
    description:
      'Mobility workshops for BJJ gyms, markets and events in Boca Raton, Delray Beach, West Palm Beach and Coral Springs. See upcoming dates and past workshops.',
  },
  'contact-us.html': {
    path: '/contact-us',
    title: 'Host a Mobility Workshop | HMN AIDE',
    description:
      'Bring a mobility workshop to your gym, club, market or team in South Florida. Tell us about your event and we’ll get back to you.',
  },
  'elon.html': {
    path: '/elon',
    title: 'How to use Elon Musk’s business method to fix your training | HMN AIDE',
    description:
      'A free playbook from Chase Yoselowitz, CSCS: Elon Musk’s 5-step method for running his companies, run on your training week.',
    image: `${SITE}/elon-og.png`,
  },
  'support.html': {
    path: '/support',
    title: 'HMN Aide App Support | HMN AIDE',
    description:
      'Help with the HMN Aide app: signing in, deleting your account and how to reach support.',
  },
}

const SAME_AS = [
  'https://www.instagram.com/hmnaide.clinic',
  'https://www.youtube.com/@hmnaide',
  'https://hmnaide.substack.com/',
]

const AREAS = [
  'Boca Raton, FL',
  'Delray Beach, FL',
  'Davie, FL',
  'Fort Lauderdale, FL',
  'West Palm Beach, FL',
  'Coral Springs, FL',
  'Palm Beach County, FL',
  'Broward County, FL',
]

const FOUNDER = {
  '@type': 'Person',
  '@id': `${SITE}/#chase`,
  name: 'Chase Yoselowitz',
  jobTitle: 'Founder and strength and mobility coach',
  image: `${SITE}/chase.jpg`,
  worksFor: { '@id': `${SITE}/#business` },
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Certified Strength and Conditioning Specialist (CSCS)',
      recognizedBy: { '@type': 'Organization', name: 'NSCA' },
    },
    { '@type': 'EducationalOccupationalCredential', name: 'B.S. Kinesiology' },
  ],
  knowsAbout: [
    'Strength and conditioning',
    'Mobility training',
    'Returning to training after injury',
    'Brazilian jiu-jitsu',
  ],
  sameAs: ['https://www.instagram.com/hmnaide.clinic'],
}

// The business itself, on every page.
export const BUSINESS = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'SportsActivityLocation'],
  '@id': `${SITE}/#business`,
  name: 'HMN AIDE',
  alternateName: 'HMN Aide',
  description:
    '1:1 strength and mobility coaching in South Florida for people getting back to training after injury, surgery or pregnancy, and for athletes who train hard.',
  url: `${SITE}/`,
  logo: `${SITE}/hmn-mark.png`,
  image: [OG_IMAGE, `${SITE}/chase.jpg`],
  email: CONTACT_EMAIL,
  priceRange: '$150–$899',
  currenciesAccepted: 'USD',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Boca Raton',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
  areaServed: AREAS.map((name) => ({ '@type': 'Place', name })),
  founder: FOUNDER,
  sameAs: SAME_AS,
  knowsAbout: [
    'Strength coaching',
    'Mobility coaching',
    'Returning to exercise after surgery',
    'Postpartum return to exercise',
    'Training through back, knee, neck and shoulder aches',
    'Mobility for Brazilian jiu-jitsu and grappling',
    'Strength training for golf, tennis, pickleball and surfing',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Coaching',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'First visit',
        description: `${FIRST_VISIT.length}: we test how you move, start training the same hour, and you leave with a plan.`,
        price: FIRST_VISIT.price,
        priceCurrency: 'USD',
        url: `${SITE}/pricing`,
      },
      ...PLANS.map((p) => ({
        '@type': 'Offer',
        name: p.name,
        description: p.about,
        price: p.price,
        priceCurrency: 'USD',
        url: `${SITE}/pricing`,
      })),
    ],
  },
}

// South Florida's UTC offset: daylight time roughly mid-March to early November.
const tz = (iso) => {
  const m = Number(iso.slice(5, 7))
  return m >= 4 && m <= 10 ? '-04:00' : '-05:00'
}

// Upcoming workshops as Event structured data, for the Workshops page.
export function eventSchemas(today = new Date().toISOString().slice(0, 10)) {
  return EVENTS.filter((e) => e.date && e.date >= today).map((e) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${e.title} at ${e.venue}`,
    description: `Mobility workshop by HMN AIDE at ${e.venue}, ${e.city}, Florida.`,
    startDate: e.time ? `${e.date}T${e.time}:00${tz(e.date)}` : e.date,
    ...(e.endTime ? { endDate: `${e.date}T${e.endTime}:00${tz(e.date)}` } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: e.access !== 'ticketed',
    location: {
      '@type': 'Place',
      name: e.venue,
      address: {
        '@type': 'PostalAddress',
        ...(e.address ? { streetAddress: e.address } : {}),
        addressLocality: e.city,
        addressRegion: 'FL',
        addressCountry: 'US',
      },
    },
    ...(e.image ? { image: `${SITE}${e.image}` } : {}),
    organizer: { '@id': `${SITE}/#business`, '@type': 'Organization', name: 'HMN AIDE', url: `${SITE}/` },
    performer: { '@type': 'Person', name: 'Chase Yoselowitz' },
    url: `${SITE}/events`,
  }))
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// The <head> tags for one page.
export function headTags(page) {
  const p = PAGES[page]
  if (!p) return ''
  const url = `${SITE}${p.path}`
  const image = p.image || OG_IMAGE
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="theme-color" content="#000000" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="HMN AIDE" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="geo.region" content="US-FL" />`,
    `<meta name="geo.placename" content="Boca Raton" />`,
  ].join('\n    ')
}
