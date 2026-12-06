import { GuideImage } from '../../components/GuideImage';
import { pageMetadata } from '../../lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Arrow, Cta, PageHero } from '../../components/blocks';
import { notFound } from 'next/navigation';
import { copy } from '../../content/copy';
import { formatDate, getGuides, MIN_PUBLISHED, publishedCount } from '../../lib/guides';
import { on } from '../../lib/sections';
import { hl, type SectionPhoto } from '../../lib/text';

export const metadata: Metadata = pageMetadata(
  '/guides/',
  copy.guides.title,
  copy.guides.description,
  publishedCount() >= MIN_PUBLISHED,
);

export default function Guides() {
  if (!on('guides')) notFound();
  const guides = getGuides();
  const t = copy.guides;
  // The picture above the guide list is optional.
  const cover: SectionPhoto | null | undefined = (t as { cover?: SectionPhoto | null }).cover;
  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={hl(t.heading)}
        intro={t.intro}
      />
      <section className="section">
        <div className="container">
          {cover && (
            <figure className="hk-guides-cover">
              <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 760px) 100vw, 1200px" />
              {cover.caption && <figcaption>{cover.caption}</figcaption>}
            </figure>
          )}
          {guides.length === 0 ? (
            <p className="hk-muted">New guides are on the way.</p>
          ) : (
            <ul className="hk-guides">
              {guides.map((g) => (
                <li key={g.slug} className="hk-guide-card reveal">
                  <Link href={`/guides/${g.slug}/`}>
                    <GuideImage guide={g} thumbnail />
                    {g.status === 'draft' && <span className="hk-draft-tag">Draft</span>}
                    <h2>{g.title}</h2>
                    <p>{g.description}</p>
                    <span className="hk-guide-card__meta">Updated {formatDate(g.updated)} <Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <Cta />
    </>
  );
}
