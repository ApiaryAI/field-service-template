import type { Client, DirectoryItem, Service, TeamProfile } from '../lib/content';

/* Business content. This is a made-up placeholder business: replace every entry.
   Keep claims here factual: no invented clients, projects, testimonials or certifications. */

/** The services the business offers. `enquiry` is the service's name in the enquiry form. */
export const services: Service[] = [
  {
    id: 'installation',
    title: 'New installations',
    summary: 'Plan the equipment, site preparation and handover for a new installation.',
    points: ['Site requirements', 'Equipment selection', 'Installation and handover'],
    enquiry: 'Installation',
  },
  {
    id: 'modernisation',
    title: 'Equipment modernisation',
    summary: 'Assess an existing system and plan which components to upgrade.',
    points: ['Review existing equipment', 'Identify upgrade options', 'Plan downtime'],
    enquiry: 'Modernisation',
  },
  {
    id: 'maintenance',
    title: 'Servicing and maintenance',
    summary: 'Arrange a one-off service or a schedule of maintenance visits.',
    points: ['Routine checks', 'Service records', 'Follow-up work'],
    enquiry: 'Maintenance',
  },
  {
    id: 'repairs',
    title: 'Fault diagnosis and repairs',
    summary: 'Identify a reported fault and discuss what it will take to repair it.',
    points: ['Fault assessment', 'Repair options', 'Return visits'],
    enquiry: 'Repair',
  },
];

/** Kinds of customer or property served: home ticker (sections.industries), about and services pages.
    Leave the list empty and those headings are left out. */
export const sectors: string[] = ['Residential customers', 'Business owners', 'Building managers', 'Community groups', 'Facilities teams'];

/** Numbered list on the home page (sections.directory), for example the kinds of equipment serviced. */
export const directory: DirectoryItem[] = [];

/** One person's profile with a career timeline on About (sections.teamProfile), or null for none:
    { name, role, portrait: { src, srcSet?, sizes?, width, height, alt }, summary, career: [{ employer, years }] }.
    Only real people, with their agreement. */
export const teamProfile: TeamProfile | null = null;

/** Replace the sample entries with customers who have agreed to be featured.
    A dark plate is available for light logos. Omit logo for a name-only card. */
const sampleLogo = { src: '/clients/logo-placeholder.svg', width: 150, height: 50 };
export const clients: Client[] = [
  { name: 'Customer 01', logo: { ...sampleLogo, dark: true } },
  { name: 'Customer 02', logo: sampleLogo },
  { name: 'Customer 03', logo: sampleLogo },
  { name: 'Customer 04', logo: sampleLogo },
  { name: 'Customer 05', logo: { ...sampleLogo, dark: true } },
  { name: 'Customer 06', logo: { ...sampleLogo, dark: true } },
  { name: 'Customer 07', logo: sampleLogo },
  { name: 'Customer 08', logo: sampleLogo },
  { name: 'Customer 09', logo: sampleLogo },
];
