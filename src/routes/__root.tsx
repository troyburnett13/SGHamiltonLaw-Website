import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'


import '../styles.css'

const SITE_URL = 'https://sghamiltonlawfirm.com'
const SITE_TITLE =
  'S.G.HAMILTONLAW INTERNATIONAL — Lawyer in Montego Bay, St. James, Jamaica | Law Firm'
const SITE_DESCRIPTION =
  'S.G.HAMILTONLAW INTERNATIONAL is a trusted Jamaican law firm led by Attorney-at-Law Shadecia Gayle Hamilton. Based at Shop 214, Baywest Shopping Centre, Montego Bay, St. James — serving Montego Bay, Trelawny, and clients across Jamaica with expertise in divorce, probate litigation, land matters, and court appearances.'
const SITE_IMAGE = `${SITE_URL}/lawyer.png`

// Local-business structured data so search engines surface the firm for
// location-based queries (e.g. "lawyer in Jamaica", "law firms in Jamaica",
// and the specific towns served below).
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'S.G.HAMILTONLAW INTERNATIONAL',
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: SITE_IMAGE,
  logo: `${SITE_URL}/logo.png`,
  telephone: ['+1-876-224-3199', '+1-876-424-3439'],
  email: 'sghamilton@sghamiltonlaw.com',
  priceRange: '$$',
  founder: {
    '@type': 'Attorney',
    name: 'Shadecia Gayle Hamilton',
    jobTitle: 'Attorney-at-Law',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop 214, Baywest Shopping Centre',
    addressLocality: 'Montego Bay',
    addressRegion: 'St. James',
    addressCountry: 'JM',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 18.4709,
    longitude: -77.921,
  },
  areaServed: [
    { '@type': 'Country', name: 'Jamaica' },
    { '@type': 'City', name: 'Montego Bay' },
    { '@type': 'AdministrativeArea', name: 'St. James' },
    { '@type': 'AdministrativeArea', name: 'Trelawny' },
  ],
  knowsAbout: [
    'Divorce',
    'Probate Litigation',
    'Land Matters',
    'Court Appearances',
    'Jamaican Law',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '17:00',
    },
  ],
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: SITE_TITLE,
      },
      {
        name: 'description',
        content: SITE_DESCRIPTION,
      },
      {
        name: 'keywords',
        content:
          'lawyer in Montego Bay, law firms in Montego Bay, attorney Montego Bay, lawyer St. James Jamaica, lawyer Trelawny, lawyer in Jamaica, law firms in Jamaica, attorney Jamaica, divorce lawyer Montego Bay, probate litigation Jamaica, land matters lawyer Jamaica, attorney-at-law Montego Bay, Baywest Shopping Centre lawyer',
      },
      {
        name: 'robots',
        content: 'index, follow',
      },
      {
        name: 'author',
        content: 'S.G. Hamilton Law',
      },
      // Geo targeting for local search
      { name: 'geo.region', content: 'JM-08' },
      { name: 'geo.placename', content: 'Montego Bay, St. James, Jamaica' },
      { name: 'geo.position', content: '18.4709;-77.921' },
      { name: 'ICBM', content: '18.4709, -77.921' },
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'S.G. Hamilton Law' },
      { property: 'og:title', content: SITE_TITLE },
      { property: 'og:description', content: SITE_DESCRIPTION },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:image', content: SITE_IMAGE },
      { property: 'og:locale', content: 'en_JM' },
      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: SITE_TITLE },
      { name: 'twitter:description', content: SITE_DESCRIPTION },
      { name: 'twitter:image', content: SITE_IMAGE },
    ],
    links: [
      { rel: 'canonical', href: SITE_URL },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
