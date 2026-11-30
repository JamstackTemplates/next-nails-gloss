import { business, headline } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** NailSalon schema derived from content/business.ts. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    name: business.name,
    description: site.description || business.introduction,
    slogan: headline,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    priceRange: business.priceRange,
    ...(business.address ? { address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      ...(business.address.region ? { addressRegion: business.address.region } : {}),
      ...(business.address.postalCode ? { postalCode: business.address.postalCode } : {}),
      addressCountry: business.address.country,
    } } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
