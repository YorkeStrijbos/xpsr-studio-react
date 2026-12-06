import { CONTACT } from '../data/site.js';
import { SITE_NAME, SITE_URL } from '../config/site.js';
import { filled } from '../data/cases.ts';

/*
 * JSON-LD-bouwers. Alleen echte gegevens: velden met [IN TE VULLEN] vallen weg.
 * TODO XPSR: sameAs (socials) bevestigen; tot dan niet opgenomen.
 */
export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'XPSR Studio',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.svg`,
  image: `${SITE_URL}/og/xpsr.jpg`,
  description: 'Content- en marketingbureau: video, fotografie, social media en advertenties, zelf gemaakt en gemeten.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.street,
    postalCode: '3844 PM',
    addressLocality: 'Harderwijk',
    addressCountry: 'NL',
  },
  telephone: '+31655188054',
  email: CONTACT.email,
  identifier: { '@type': 'PropertyValue', propertyID: 'KVK', value: '99889102' },
  areaServed: { '@type': 'Country', name: 'Nederland' },
});

export const faqPage = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items
    .filter((f) => filled(f.q) && filled(f.a))
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const service = ({ name, description, path }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE_URL}${path}`,
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: { '@type': 'Country', name: 'Nederland' },
});

// Kruimelpad: items van { name, path }, beginnend bij de homepage.
export const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});

// VideoObject. TODO XPSR: uploadDate per video (Google vraagt erom); tot dan weggelaten.
export const video = ({ name, description, contentUrl, thumbnailUrl }) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name,
  description,
  contentUrl: contentUrl.startsWith('http') ? contentUrl : `${SITE_URL}${contentUrl}`,
  thumbnailUrl: thumbnailUrl.startsWith('http') ? thumbnailUrl : `${SITE_URL}${thumbnailUrl}`,
});
