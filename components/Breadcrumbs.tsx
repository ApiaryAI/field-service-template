import Link from 'next/link';
import { siteUrl } from '../lib/seo';

type Crumb = { name: string; href: string };

/** `trail={false}` hides the round links but keeps the breadcrumb data search engines read. */
export function Breadcrumbs({ parents, current, trail = true }: { parents: Crumb[]; current: Crumb; trail?: boolean }) {
  const ancestors = [{ name: 'Home', href: '/' }, ...parents];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [...ancestors, current].map(({ name, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: siteUrl(href),
    })),
  };

  return (
    <>
      {trail && (
        <nav className="hk-policy__nav" aria-label="Breadcrumb">
          {ancestors.map(({ name, href }) => <Link key={href} href={href}>{name}</Link>)}
        </nav>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  );
}
