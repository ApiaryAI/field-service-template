import { GuideImage } from '../../../components/GuideImage';
import { pageMetadata } from '../../../lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow, Cta } from '../../../components/blocks';
import { copy } from '../../../content/copy';
import { company, serviceById } from '../../../lib/content';
import { on } from '../../../lib/sections';
import { withoutPlace } from '../../../lib/service-menu';
import { fill } from '../../../lib/text';
import { siteUrl } from '../../../lib/seo';
import { servicePages, servicePagePath } from '../../../lib/service-pages';
import { formatDate, getGuide, getGuides } from '../../../lib/guides';

// Every published guide is prebuilt; unknown addresses and unpublished drafts are 404s.
export const dynamicParams = false;

// Retain a not-found placeholder when the library has no published guides.
const NONE = 'none';

export function generateStaticParams() {
  const slugs = on('guides') ? getGuides().map((g) => ({ slug: g.slug })) : [];
  return slugs.length ? slugs : [{ slug: NONE }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = on('guides') ? getGuide((await params).slug) : undefined;
  if (!guide) return {};
  return {
    ...pageMetadata(`/guides/${guide.slug}/`, guide.title, guide.description, guide.status === 'published'),
    authors: [{ name: company.name, url: '/about/' }],
    openGraph: { ...pageMetadata(`/guides/${guide.slug}/`, guide.title, guide.description).openGraph, type: 'article', publishedTime: guide.published, modifiedTime: guide.updated, authors: [company.name] },
    ...(guide.status === 'draft' ? { robots: { index: false, follow: false } } : {}),
  };
}

/** The help box line, with {phoneLink} as a call link. */
function helpText(text: string) {
  const [before, after = ''] = fill(text).split('{phoneLink}');
  return <>{before}<a href={company.phoneHref}>{company.phone}</a>{after}</>;
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = on('guides') ? getGuide((await params).slug) : undefined;
  if (!guide) notFound();
  const related = guide.related.map((slug) => getGuide(slug)).filter((g) => g !== undefined);
  const services = guide.services.map(serviceById).filter((s) => s !== undefined);
  const help = guide.servicePages.length
    ? guide.servicePages.map((slug) => servicePages.find((p) => p.slug === slug)).filter((p) => p !== undefined)
      .map((p) => ({ key: p.slug, href: servicePagePath(p.slug), label: withoutPlace(p.title) }))
    : services.map((s) => {
      const page = servicePages.find((item) => item.serviceId === s.id);
      return { key: s.id, href: page ? servicePagePath(page.slug) : `/services/#${s.id}`, label: s.title };
    });

  // Company authorship: guides are published under the business name, not a personal author.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    author: { '@type': 'Organization', name: company.name, url: siteUrl('/about/') },
    publisher: { '@type': 'Organization', name: company.name, '@id': `${siteUrl()}#organization` },
    mainEntityOfPage: siteUrl(`/guides/${guide.slug}/`),
    url: siteUrl(`/guides/${guide.slug}/`),
    ...(guide.image ? { image: new URL(guide.image, siteUrl()).href } : {}),
  };

  return (
    <>
      <article className="hk-article">
        <header className="hk-article__head">
          <div className="container hk-article__narrow">
            {guide.status === 'draft' && (
              <p className="hk-draft-banner">{copy.guides.draftBanner}</p>
            )}
            <p className="eyebrow"><Link href="/guides/">Guides</Link></p>
            <h1>{guide.title}</h1>
            <p className="hk-article__byline">
              A guide from <Link href="/about/">{company.name}</Link> · Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
            </p>
          </div>
        </header>
        <div className="container hk-article__narrow">
          {guide.image && (
            <figure className="hk-guide-figure">
              <GuideImage guide={guide} />
              <figcaption>{guide.imageCaption} <a href={guide.image} target="_blank" rel="noopener noreferrer">{guide.image.endsWith('.svg') ? 'View larger diagram' : 'View larger photo'}</a></figcaption>
            </figure>
          )}
          <div className="hk-article__body" dangerouslySetInnerHTML={{ __html: guide.html }} />

          {on('guideHelp') && help.length > 0 && (
            <aside className="hk-article__help" aria-label={copy.guides.helpLabel}>
              <h2>Need a hand?</h2>
              <p>{helpText(copy.guides.helpText)}</p>
              <ul>
                {help.map((h) => <li key={h.key}><Link href={h.href}>{h.label} <Arrow /></Link></li>)}
              </ul>
            </aside>
          )}

          {related.length > 0 && (
            <nav className="hk-article__related" aria-label="Related guides">
              <h2>Related guides</h2>
              <ul>
                {related.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}/`}>{g.title} <Arrow /></Link></li>)}
              </ul>
            </nav>
          )}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </article>
      <Cta />
    </>
  );
}
