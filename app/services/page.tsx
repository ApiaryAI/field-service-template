import { pageMetadata } from '../../lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow, Cta, PageHero } from '../../components/blocks';
import { copy } from '../../content/copy';
import { sectors } from '../../lib/content';
import { on } from '../../lib/sections';
import { hl } from '../../lib/text';
import { serviceCardLinkText, serviceGroups, serviceMenu, serviceName, servicePhoto } from '../../lib/service-menu';
import { serviceIdsFor, servicePagePath, visibleService } from '../../lib/service-pages';

export const metadata: Metadata = pageMetadata('/services/', copy.services.title, copy.services.description);

// One menu of the service pages, in three groups. Each card is a single link to its page,
// so this page does not repeat what the service pages say. Cards keep the ids of the
// older /services/#id links.
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow={copy.services.eyebrow}
        title={hl(copy.services.heading)}
        intro={copy.services.intro}
      />

      <section className="section">
        <div className="container hk-range" id="service-range">
          {serviceGroups.filter((group) => group.slugs.some(visibleService)).map((group, g) => (
            <section key={group.id} className="hk-range__group" aria-labelledby={group.id}>
              <header className="reveal">
                <h2 id={group.id}>{group.title}</h2>
                <p>{group.intro}</p>
              </header>
              <ul className="hk-range__cards">
                {group.slugs.filter(visibleService).map((slug) => {
                  const [id, ...otherIds] = serviceIdsFor(slug);
                  const photo = servicePhoto(slug);
                  return (
                    <li key={slug} id={id} className="hk-range__card reveal">
                      {otherIds.map((other) => <span key={other} id={other} />)}
                      <Link href={servicePagePath(slug)}>
                        {/* Decorative here: the heading beside it names the service. */}
                        {on('servicePhotos') && <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 559px) 100vw, (max-width: 899px) 40vw, 400px" alt="" width={1200} height={800} loading={g === 0 ? 'eager' : 'lazy'} decoding="async" />}
                        <div>
                          <h3>{serviceName(slug)}</h3>
                          <p>{serviceMenu[slug].summary}</p>
                          <span className="hk-range__more">{serviceCardLinkText(serviceName(slug))} <Arrow /></span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {sectors.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <h2 className="reveal">{copy.services.sectorsTitle}</h2>
            <ul className="hk-tags reveal">{sectors.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </section>
      )}

      <Cta />
    </>
  );
}
