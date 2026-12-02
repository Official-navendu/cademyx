import { BRAND, CONTACT_INFO } from './constants';
import { absoluteUrl, getSiteUrl } from './metadata';

/**
 * Site-wide Organization entity. Only facts published on the website are used
 * (name, logo, address, contact details, social profiles) — no ratings,
 * accreditations or credentials are asserted.
 */
export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: BRAND.name,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(BRAND.assets.logo),
    },
    description: BRAND.description,
    email: CONTACT_INFO.primaryEmail,
    telephone: CONTACT_INFO.phoneTel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT_INFO.office,
      addressLocality: CONTACT_INFO.city,
      addressRegion: CONTACT_INFO.state,
      postalCode: CONTACT_INFO.postalCode,
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: CONTACT_INFO.primaryEmail,
      telephone: CONTACT_INFO.phoneTel,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      CONTACT_INFO.social.facebook,
      CONTACT_INFO.social.instagram,
      CONTACT_INFO.social.linkedin,
      CONTACT_INFO.social.twitter,
    ],
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: BRAND.name,
    url: siteUrl,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Describes the advisory service CademyX offers for a program. CademyX is not
 * the degree-awarding institution, so the program is modelled as the subject
 * of a guidance Service provided by the Organization.
 */
export function buildProgramServiceJsonLd(program: {
  title: string;
  slug: string;
  shortDescription: string;
  category: string;
}) {
  const siteUrl = getSiteUrl();
  const isCertification = program.category === 'Certifications';
  const isDoctorate = program.category === 'Doctorate';
  const name = isCertification
    ? `${program.title} Certification Guidance`
    : isDoctorate
    ? `${program.title} Guidance`
    : `${program.title} Admission Guidance`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: isCertification ? 'Certification guidance' : 'Academic admission guidance',
    description: program.shortDescription,
    url: `${siteUrl}/programs/${program.slug}`,
    areaServed: 'IN',
    provider: {
      '@id': `${siteUrl}/#organization`,
    },
  };
}

/**
 * Typed WebPage entity (e.g. AboutPage, ContactPage) tied to the site-wide
 * WebSite and Organization nodes, so search engines connect the page to the brand.
 */
export function buildWebPageJsonLd(page: {
  type: 'WebPage' | 'AboutPage' | 'ContactPage';
  name: string;
  description: string;
  path: string;
}) {
  const siteUrl = getSiteUrl();
  const url = absoluteUrl(page.path);
  return {
    '@context': 'https://schema.org',
    '@type': page.type,
    '@id': `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };
}

/** Serialises JSON-LD safely for inline <script> injection. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
