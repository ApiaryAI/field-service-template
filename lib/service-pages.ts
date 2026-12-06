import { mainServicePages, servicePages as pages } from '../content/service-pages';
import { on } from './sections';

/* Engine side of the service pages. The pages themselves (wording, FAQs, checklists)
   are business content in content/service-pages.ts. */

export interface ServicePage {
  slug: string;
  title: string;
  description: string;
  intro: string;
  serviceId: string;
  /** Two choices shown side by side before the sections. */
  options?: { heading: string; items: { title: string; text: string }[] };
  /** Text may link another page of this site as [link text](/path/). */
  sections: { title: string; text: string }[];
  checklist: string[];
  questions: { question: string; answer: string }[];
  /** Guide slugs to show, in order; the first three published are used. Without this, the three newest guides tagged with serviceId. */
  guides?: string[];
  /** Manufacturer named by the page. The page then shows the independence notice and stays out of the header menu. */
  brand?: string;
  /** Slug of the general service page this page sits under, shown in its breadcrumb. */
  parent?: string;
}

/** Every service page in the content, including any switched off. */
export const allServicePages: ServicePage[] = pages;

/** The service pages this build publishes: manufacturer pages only while sections.brandPages is on. */
export const servicePages: ServicePage[] = pages.filter((page) => !page.brand || on('brandPages'));

/** Whether a service page slug is published in this build. */
export const visibleService = (slug: string) => servicePages.some((page) => page.slug === slug);

export const servicePagePath = (slug: string) => `/services/${slug}/`;

/** The service page each service in content/business.ts links to from the home, about and services pages. */
export const mainServicePage = (serviceId: string) => servicePages.find((page) => page.slug === mainServicePages[serviceId])!;

/** The service ids a page stands for, so older /services/#id links can land on its card. */
export const serviceIdsFor = (slug: string) => Object.keys(mainServicePages).filter((id) => mainServicePages[id] === slug);
