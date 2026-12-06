import { copy } from '../content/copy';
import { serviceGroups, serviceMenu } from '../content/service-menu';
import { site } from '../content/site';
import { servicePages } from './service-pages';

export { serviceGroups, serviceMenu };

/** A page title without the trailing place name (content/site.ts area.place), for menus where the place is already clear. */
export const withoutPlace = (title: string) => title.endsWith(` ${site.area.place}`) ? title.slice(0, -(site.area.place.length + 1)) : title;

/** A service's short name for menus and cards. Manufacturer pages carry copy.servicePage.brandPrefix wherever they are listed. */
export const serviceName = (slug: string) => {
  const page = servicePages.find((item) => item.slug === slug)!;
  const name = withoutPlace(page.title);
  return page.brand ? `${copy.servicePage.brandPrefix} ${name}` : name;
};

/** A service page's photo: 600 and 1200 pixel wide WebP files in public/services/, both 3:2. */
export const servicePhoto = (slug: string) => {
  const file = serviceMenu[slug]?.photo ?? slug;
  const [small, large] = serviceMenu[slug]?.widths ?? [600, 1200];
  return {
    src: `/services/${file}-${large}.webp`,
    srcSet: `/services/${file}-${small}.webp ${small}w, /services/${file}-${large}.webp ${large}w`,
  };
};

export const serviceCardLinkText = (name: string) =>
  `More about ${name.charAt(0).toLowerCase()}${name.slice(1)}`;
