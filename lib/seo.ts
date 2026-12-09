import { IS_TEMPLATE_DEMO } from './demo';
import type { Metadata } from 'next';
import { site } from '../content/site';
import { company } from './content';
import { socialProfiles } from './sections';

/** Canonical origin, home page title and default description, from content/site.ts. */
export const SITE_URL = site.url;
export const SITE_TITLE = site.title;
export const SITE_DESCRIPTION = site.description;

// Vercel supplies this at build time. Local builds and previews stay excluded.
// NODE_ENV alone is insufficient: preview deployments also build in production mode.
export const IS_PRODUCTION_DEPLOYMENT = process.env.VERCEL_ENV === 'production' && !IS_TEMPLATE_DEMO;

// Preview shares must load their image from the preview, before the domain moves.
const IMAGE_BASE_URL = !IS_PRODUCTION_DEPLOYMENT && process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : SITE_URL;
const SOCIAL_IMAGE_URL = `${IMAGE_BASE_URL}${site.socialImage.path}`;

export function siteUrl(path = '/') {
  return `${SITE_URL}${path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`}`;
}

export function pageMetadata(path: string, title: string, description: string, index = true): Metadata {
  const fullTitle = title === SITE_TITLE ? title : `${title} | ${company.name}`;
  return {
    title,
    description,
    alternates: IS_TEMPLATE_DEMO ? undefined : { canonical: siteUrl(path) },
    robots: {
      index: IS_PRODUCTION_DEPLOYMENT && index,
      follow: IS_PRODUCTION_DEPLOYMENT,
    },
    openGraph: {
      type: 'website',
      locale: site.locale,
      siteName: company.name,
      url: siteUrl(path),
      title: fullTitle,
      description,
      images: [{ url: SOCIAL_IMAGE_URL, width: 1200, height: 630, alt: site.socialImage.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [SOCIAL_IMAGE_URL],
    },
  };
}

/** Only verified public company facts; no invented address, ratings or affiliations. */
const profiles = [...new Set([...socialProfiles(), ...(site.localBusiness?.profileUrl ? [site.localBusiness.profileUrl] : [])])];
export const businessStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': site.localBusiness ? 'LocalBusiness' : 'Organization',
      ...(site.localBusiness ? {
        address: { '@type': 'PostalAddress', addressLocality: site.localBusiness.locality, addressRegion: site.localBusiness.region, addressCountry: site.localBusiness.country },
        areaServed: { '@type': 'Place', name: site.area.served },
      } : {}),
      '@id': `${SITE_URL}/#organization`,
      name: company.name,
      url: siteUrl(),
      logo: { '@type': 'ImageObject', url: `${SITE_URL}${site.schemaLogo}` },
      telephone: company.tel.replace('tel:', ''),
      email: company.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: company.tel.replace('tel:', ''),
        email: company.email,
        contactType: 'Customer enquiries',
      },
      ...(profiles.length ? { sameAs: profiles } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: siteUrl(),
      name: company.name,
      inLanguage: site.language,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};
