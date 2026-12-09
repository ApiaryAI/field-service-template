import { site } from '../content/site';
import { contactHref } from './demo';
import { on, sections } from './sections';

/* Engine view of the business content. The facts and wording live in content/;
   components import them from here so the shapes stay in one place. */

export const company = {
  name: site.name, phone: site.phone, tel: site.tel, email: site.email,
  phoneHref: contactHref(site.tel), emailHref: contactHref(`mailto:${site.email}`),
};

/** Legal pages, linked from the footer bar and from each policy page. */
export const policyLinks = [
  { href: '/privacy/', label: 'Privacy' },
  { href: '/terms/', label: 'Website terms' },
  { href: '/accessibility/', label: 'Accessibility' },
  { href: '/cookies/', label: 'Cookies' },
];

/** Main menu links. Projects appear while sections.projects is on. */
export const nav = [
  { href: '/services', label: 'Services' },
  ...(on('projects') ? [{ href: '/projects', label: 'Projects' }] : []),
  ...(on('fleet') ? [{ href: '/fleet', label: sections.fleet.label }] : []),
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

/** Main menu links. Guides (before Contact) only once the section is shown; see app/layout.tsx. */
export const navLinks = (showGuides: boolean) =>
  showGuides ? [...nav.slice(0, -1), { href: '/guides', label: 'Guides' }, nav[nav.length - 1]] : nav;

/** One service the business offers; `enquiry` is its name in the enquiry form. */
export interface Service {
  id: string;
  title: string;
  summary: string;
  points: string[];
  enquiry: string;
}

/** A client shown in the carousel. `dark` marks white artwork that needs a dark plate. */
export interface Client {
  name: string;
  logo?: { src: string; width: number; height: number; dark?: boolean };
}

/** A team member's profile with career history, shown on About at /about/#team.
    content/business.ts exports `teamProfile` as one of these, or null when the business shows none. */
export interface TeamProfile {
  name: string;
  role: string;
  portrait: { src: string; srcSet?: string; sizes?: string; width: number; height: number; alt: string };
  summary: string;
  career: { employer: string; years: string }[];
}

/** One row of the home-page directory (for example, the kinds of equipment serviced). */
export interface DirectoryItem { level: string; title: string; text: string }

export { clients, directory, sectors, services, teamProfile } from '../content/business';
import { services } from '../content/business';

export const serviceById = (id: string) => services.find((s) => s.id === id)!;
