import { IS_TEMPLATE_DEMO } from './demo';
import { copy } from '../content/copy';
import { company, navLinks, teamProfile } from './content';
import { getProjects } from './projects';
import { getGuides } from './guides';
import { serviceGroups, serviceName } from './service-menu';
import { aboutPages, aboutPath, enabledPages, on, sections } from './sections';
import { visibleService } from './service-pages';

export interface MenuLink { href: string; label: string }
export interface MenuGroup { title: string; href: string; items: MenuLink[] }
/** `groups`, when present, replaces the flat `items` list in the dropdown with one titled column per group. */
export interface Menu extends MenuLink { blurb: string; overview: string; items: MenuLink[]; groups?: MenuGroup[] }

/** The header's dropdown menus, built on the server so guide and service data stay out of the browser bundle.
    Wording is in content/copy.ts (`menus`). */
export function getMenus(showGuides: boolean): Menu[] {
  const m = copy.menus;
  const published = new Set(getGuides().filter((g) => g.status === 'published').map((g) => g.slug));
  const details: Record<string, Omit<Menu, 'href' | 'label'>> = {
    '/services': {
      blurb: m.services.blurb,
      overview: m.services.overview,
      items: [],
      // Same groups, order and names as the services page, so the menu and the page read the same way.
      groups: serviceGroups
        .map((group) => ({ title: group.title, href: `/services/#${group.id}`, items: group.slugs.filter(visibleService).map((slug) => ({ href: `/services/${slug}/`, label: serviceName(slug) })) }))
        .filter((group) => group.items.length > 0),
    },
    '/projects': {
      blurb: m.projects.blurb,
      overview: m.projects.overview,
      items: (on('projects') ? getProjects() : []).slice(0, 4).map(project => ({ href: `/projects/${project.slug}/`, label: project.title })),
    },
    '/guides': {
      blurb: m.guides.blurb,
      overview: m.guides.overview,
      items: m.guides.links.filter((g) => published.has(g.slug)).map((g) => ({ href: `/guides/${g.slug}/`, label: g.label })),
    },
    '/about': {
      blurb: m.about.blurb,
      overview: m.about.overview,
      items: [
        ...aboutPages().map(p => ({ href: aboutPath(p.slug), label: p.label })),
        ...(!(on('team') && sections.team.members.length) && on('teamProfile') && teamProfile ? [{ href: '/about/#team', label: m.about.teamLink }] : []),
        ...enabledPages().map((p) => ({ href: `${p.href}/`, label: p.label })),
      ],
    },
    '/fleet': {
      blurb: sections.fleet.intro ?? '',
      overview: sections.fleet.title,
      items: sections.fleet.groups.flatMap((g) => g.items).slice(0, 6).map((i) => ({ href: `/fleet/${i.slug}/`, label: i.name })),
    },
    '/contact': {
      blurb: m.contact.blurb,
      overview: m.contact.overview,
      items: IS_TEMPLATE_DEMO ? [] : [{ href: company.tel, label: `Call ${company.phone}` }, { href: `mailto:${company.email}`, label: m.contact.emailLink }],
    },
  };
  return navLinks(showGuides).map((link) => ({ ...link, ...details[link.href] }));
}
