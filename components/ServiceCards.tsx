import Link from 'next/link';
import { serviceCardLinkText, serviceMenu, serviceName, servicePhoto } from '../lib/service-menu';
import { servicePagePath } from '../lib/service-pages';
import { on } from '../lib/sections';
import { Arrow } from './blocks';

/** Services as picture cards for the home page: the same card as on the Services page (photo, name, one line, link).
    Every name, line and photo description comes from lib/service-menu.ts, so the two pages cannot disagree. */
export function ServiceCards({ slugs }: { slugs: string[] }) {
  return (
    <ul className="hk-range__cards">
      {slugs.map((slug) => {
        const photo = servicePhoto(slug);
        const name = serviceName(slug);
        return (
          <li key={slug} className="hk-range__card reveal">
            <Link href={servicePagePath(slug)}>
              {on('servicePhotos') && <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 559px) 100vw, (max-width: 899px) 40vw, 400px" alt="" width={1200} height={800} loading="lazy" decoding="async" />}
              <div>
                <h4>{name}</h4>
                <p>{serviceMenu[slug].summary}</p>
                <span className="hk-range__more">{serviceCardLinkText(name)} <Arrow /></span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
