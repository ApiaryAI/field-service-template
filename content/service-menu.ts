/* Service menu for the placeholder business: groups on the services page and in the header menu,
   and each service page's card summary, photo description and related services. */

// The services menu: every service page appears once, in one group.
export const serviceGroups: { id: string; title: string; intro: string; slugs: string[] }[] = [
  {
    id: 'new-installations',
    title: 'Installation',
    intro: 'Plan new equipment for a new build or an existing site.',
    slugs: ['installation-yourtown'],
  },
  {
    id: 'equipment-upgrades',
    title: 'Modernisation',
    intro: 'Upgrade an existing system when parts are ageing or the way the equipment is used has changed.',
    slugs: ['modernisation-yourtown'],
  },
  {
    id: 'service-and-repairs',
    title: 'Service, maintenance and repairs',
    intro: 'Book a routine service, arrange ongoing maintenance or get help with a fault.',
    slugs: ['maintenance-yourtown', 'repairs-yourtown'],
  },
];

/** One line for the menu card, the description of the page's photo, and the services shown at the foot of the page.
 *  With sections.servicePhotos on, each page needs public/services/<slug>-600.webp and -1200.webp;
 *  `photo` names another page's slug when a page shares that page's photo. */
export const serviceMenu: Record<string, { summary: string; photoAlt: string; related: string[]; photo?: string; widths?: [number, number] }> = {
  'modernisation-yourtown': { summary: 'Review ageing controls and components and plan upgrades around site downtime.', photo: 'repairs', widths: [280, 330], photoAlt: 'Electrical controls mounted inside a cabinet', related: ['installation-yourtown', 'maintenance-yourtown', 'repairs-yourtown'] },
  'maintenance-yourtown': { summary: 'Book regular maintenance or arrange a one-off inspection.', photo: 'maintenance', widths: [400, 610], photoAlt: 'Motor and grooved pulley in a machine room', related: ['repairs-yourtown', 'installation-yourtown'] },
  'repairs-yourtown': { summary: 'Identify a fault and explore the available repair options.', photo: 'repairs', widths: [280, 330], photoAlt: 'Electrical controls mounted inside a cabinet', related: ['maintenance-yourtown', 'installation-yourtown'] },
  'installation-yourtown': { summary: 'Plan a new installation for your building or equipment.', photo: 'installation', widths: [280, 370], photoAlt: 'Illuminated entrance to a commercial building', related: ['modernisation-yourtown', 'maintenance-yourtown', 'repairs-yourtown'] },
};
