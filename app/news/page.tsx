import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Cta, PageHero } from '../../components/blocks';
import { NewsList } from '../../components/Sections';
import { getNews } from '../../lib/news';
import { on, sections } from '../../lib/sections';
import { pageMetadata } from '../../lib/seo';
import { hl } from '../../lib/text';

const s = sections.news;
export const metadata = pageMetadata('/news/', s.title, s.intro ?? s.title);

// Laid out like the guides page: heading band, optional cover picture, then one card per post.
export default function News() {
  if (!on('news')) notFound();
  const news = getNews();
  const cover = s.cover;
  return (
    <>
      <PageHero eyebrow={s.label} title={hl(s.heading ?? s.title)} intro={s.intro} />
      <section className="section">
        <div className="container">
          {cover && (
            <figure className="hk-guides-cover">
              <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 760px) 100vw, 1200px" />
              {cover.caption && <figcaption>{cover.caption}</figcaption>}
            </figure>
          )}
          {news.length ? <NewsList articles={news} /> : <p className="hk-muted">News will be added here.</p>}
        </div>
      </section>
      <Cta />
    </>
  );
}
