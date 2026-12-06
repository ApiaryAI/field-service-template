import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow, Cta } from '../../../components/blocks';
import { company } from '../../../lib/content';
import { sections } from '../../../lib/sections';
import { formatDate } from '../../../lib/guides';
import { getArticle, getNews, newsSrcSet } from '../../../lib/news';
import { pageMetadata, siteUrl } from '../../../lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  const news = getNews();
  return news.length ? news.map(a => ({ slug: a.slug })) : [{ slug: 'none' }];
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMetadata(`/news/${a.slug}/`, a.title, a.summary) : {};
}

export default async function Article({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const more = getNews().filter(other => other.slug !== a.slug).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.title,
    description: a.summary,
    datePublished: a.date,
    author: { '@type': 'Organization', name: company.name, url: siteUrl('/about/') },
    publisher: { '@type': 'Organization', name: company.name, '@id': `${siteUrl()}#organization` },
    mainEntityOfPage: siteUrl(`/news/${a.slug}/`),
    url: siteUrl(`/news/${a.slug}/`),
    ...(a.image ? { image: new URL(a.image, siteUrl()).href } : {}),
  };
  // Laid out like a guide: heading band, picture, body, then links to other posts.
  return (
    <>
      <article className="hk-article">
        <header className="hk-article__head">
          <div className="container hk-article__narrow">
            <p className="eyebrow"><Link href="/news/">{sections.news.label}</Link></p>
            <h1>{a.title}</h1>
            <p className="hk-article__byline">
              News from <Link href="/about/">{company.name}</Link> · Posted <time dateTime={a.date}>{formatDate(a.date)}</time>
            </p>
          </div>
        </header>
        <div className="container hk-article__narrow">
          {a.image && (
            <figure className="hk-guide-figure">
              <img src={a.image} srcSet={newsSrcSet(a.image)} sizes="(max-width: 760px) 94vw, 720px" alt={a.imageAlt} width={960} height={640} decoding="async" />
            </figure>
          )}
          <div className="hk-article__body" dangerouslySetInnerHTML={{ __html: a.html }} />
          {more.length > 0 && (
            <nav className="hk-article__related" aria-label="More news">
              <h2>More news</h2>
              <ul>
                {more.map(other => <li key={other.slug}><Link href={`/news/${other.slug}/`}>{other.title} <Arrow /></Link></li>)}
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
