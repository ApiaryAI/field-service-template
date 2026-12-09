import employees from './employees.json';
import type { Sections } from '../lib/sections';

const sampleSupplierLogo = { src: '/clients/logo-placeholder.svg', width: 150, height: 50 };

/* Which optional sections this site shows. Set `enabled: false` to remove a section from its
   pages, menus, footer and sitemap. The placeholder business has most of them off, because it has
   no real photos, clients or staff to show; switch each one on when its content is real.
   Projects are on with one sample job (content/projects.json) and guides with three sample guides
   (content/guides/sample-guide-*.md) so those pages can be seen; replace the samples with real ones,
   or switch the section off, before the site goes live.
   Wording for each section is in content/copy.ts, and the
   facts behind it (services, clients, team, projects, guides) in the other content files.
   Never switch a section on with invented clients, staff, reviews, licences or history. */

const sections: Sections = {
  /* ----- Sections this site added to the starter's set ----- */
  /** Large logo at the top of the home hero. */
  heroLogo: { enabled: true },
  /** Picture beside the home hero copy: the photo in copy.home.heroPhoto. Without a photo nothing is shown. */
  heroArt: { enabled: true },
  /** Short facts under the home hero buttons (copy.home.readouts). */
  heroFacts: { enabled: true },
  /** Scrolling strip of sectors under the home hero (content/business.ts `sectors`). */
  industries: { enabled: true },
  /** "What we do": services grouped into channels, with an urgent call strip (content/service-menu.ts). */
  channels: { enabled: true, urgentStrip: true },
  /** Home-page about teaser with a photo (copy.home.intro). */
  homeAbout: { enabled: true },
  /** Client logo carousel on the home page (content/business.ts `clients`). */
  clients: { enabled: true },
  /** Numbered list on the home page, e.g. kinds of equipment serviced (content/business.ts `directory`). */
  directory: { enabled: false },
  /** Project pages (content/projects.json): /projects/, the home teaser, menus and service page links. */
  projects: { enabled: true },
  /** Guides (content/guides/*.md): /guides/, menus, and guide lists on service pages. */
  guides: { enabled: true },
  /** Hand-picked or automatic guide list at the foot of each service page. Needs `guides`. */
  serviceGuides: { enabled: true },
  /** "Need a hand?" box at the end of each guide, linking its service pages. Needs `guides`. */
  guideHelp: { enabled: true },
  /** Team profile with career timeline on About (content/business.ts `teamProfile`). */
  teamProfile: { enabled: false },
  /** Photos of each service (public/services/) on the services page, service pages and related cards. */
  servicePhotos: { enabled: true },
  /** Service pages that name a manufacturer (`brand` in content/service-pages.ts), with the independence notice. */
  brandPages: { enabled: false },
  /** The business's own privacy policy and terms of service (content/business-policies.json)
      at /privacy-policy/ and /terms-of-service/, beside the website policies. */
  businessPolicies: { enabled: false },

  /* ----- Sections from the service-business starter; each takes its content right here ----- */
  emergency: { enabled: false, label: '24/7 emergency line', phone: '', tel: '', text: '' },
  licences: {
    enabled: true,
    intro: 'Sample cards for this template. Replace them with the licences, memberships and insurance held by your business or team.',
    // Replace the placeholder with the operator's ABN, or leave it blank to hide it. A real 11-digit ABN gets a link to ABN Lookup.
    abn: 'XX XXX XXX XXX',
    // Everything here shows on one page, /about/licences/, in three headed groups. A group with nothing in it is left out.
    // Only `label` is required on a licence. `issuer` is who granted it (name the state), `scope` is the class or the work
    // it covers, and `href` is the public register page where a customer can check it. Never print a number that is not confirmed.
    items: [
      { label: 'Trade contractor licence', issuer: 'State licensing authority', number: 'XXXXXX', holder: 'Example Trade Operations Pty Ltd', scope: 'Installation, maintenance and repair' },
      // A licence with a `number` is also printed in the footer line, so give numbers only to the ones worth showing there.
      { label: 'Individual trade licence', issuer: 'State licensing authority', holder: 'Name of licence holder' },
    ],
    memberships: [
      { organisation: 'Industry association', type: 'Business membership', holder: 'Name of member business' },
      { organisation: 'Trade union', type: 'Individual membership', holder: 'Name of member' },
    ],
    insurance: [
      { cover: 'Public liability', insured: 'Name of insured business', insurer: 'Name of insurer', limit: '$XX million' },
      { cover: 'Professional indemnity', insured: 'Name of insured business' },
      { cover: 'Workers\u2019 compensation', insured: 'Name of insured employer' },
    ],
  },
  capabilityStatement: {
    enabled: true,
    summary: 'Example Trade Services installs and modernises equipment in Yourtown and provides servicing, maintenance and repairs for homes, businesses and managed properties.',    // The page is a fact sheet for builders, facility managers and procurement teams. It fills itself from the rest of
    // the site: services, sectors, licences, insurance, memberships and projects. Only these few facts are entered here.
    established: '2014',
    teamSize: 'XX staff',
    contact: { name: 'Name of contact', role: 'Role', phone: '0491 570 006', email: 'hello@example.com' },
    // Photos across the foot of the cover. These reuse the AI-made example photos; replace them with the business's own.
    photos: [
      { src: '/values/technician-fitting-safety-lockout-tag', alt: 'A technician in safety glasses fits a red lock and tag to a switchboard isolator.' },
      { src: '/values/technician-explaining-fault-to-customer', alt: 'A technician shows a worn part to a building manager at an open equipment cabinet.' },
      { src: '/values/two-technicians-working-together', alt: 'Two technicians work together on pipework in a plant room.' },
      { src: '/values/technician-phoning-customer-about-return-visit', alt: 'A technician at the back of a work van, on the phone and reading a tablet.' },
      { src: '/values/senior-technician-training-apprentice', alt: 'An experienced technician guides an apprentice using a multimeter.' },
    ],
  },
  suppliers: {
    enabled: true, label: 'Suppliers', title: 'What our suppliers provide',
    intro: 'See where parts and equipment come from and which services they support.',
    items: [
      { slug: 'controls-supplier', name: 'Example Controls Supplier', example: true, logo: sampleSupplierLogo,
        supplies: 'Supplies replacement control panels and relays for equipment upgrades and repairs.',
        services: ['modernisation-yourtown', 'repairs-yourtown'] },
      { slug: 'mechanical-supplier', name: 'Example Mechanical Supplier', example: true, logo: { ...sampleSupplierLogo, dark: true },
        supplies: 'Supplies bearings and drive belts used during scheduled maintenance.',
        services: ['maintenance-yourtown'] },
      { slug: 'electrical-supplier', name: 'Example Electrical Supplier', example: true, logo: sampleSupplierLogo,
        supplies: 'Supplies cable, terminals and enclosures for new equipment installations.',
        services: ['installation-yourtown'] },
      { slug: 'drive-supplier', name: 'Example Drive Supplier', example: true, logo: { ...sampleSupplierLogo, dark: true },
        supplies: 'Supplies replacement drive units for existing equipment.',
        services: ['modernisation-yourtown'] },
    ],
  },
  serviceAreas: { enabled: false, label: 'Service areas', title: 'Where we work', intro: '', areas: [] },
  testimonials: { enabled: false, label: 'What clients say', title: 'What clients say', items: [] },
  team: {
    enabled: true,
    label: 'Our team',
    title: 'The people on your job',
    intro: 'Meet the team and explore their work histories. These are fictional sample profiles.',
    profileNote: 'Fictional sample profile for this website template.',
    all: 'Meet the whole team',
    basedIn: 'Based in',
    // Each person in content/employees.json can name a group and a location. Set the order of the
    // headings here. Headings only appear when there is more than one group or location in use.
    // Use the trade's own words, not a catch-all. A plumbing firm calls the people who install
    // 'Plumbers' and the people who service and maintain 'Technicians', so it would list
    // ['Leadership', 'Plumbers', 'Technicians', 'Office'].
    groups: ['Leadership', 'Technicians', 'Office'],
    locations: [],
    members: employees,
  },
  awards: { enabled: false, label: 'Awards', title: 'Recognition', items: [] },
  history: {
    enabled: true, label: 'Company history', title: 'Milestones',
    intro: 'An example timeline of how a local service business grew. The dates and events are fictional.',
    // Each year needs only `year` and `title`. Add as much as the year deserves: `text`, more `paragraphs`,
    // dot `points`, one or more `photos` (each with a description and an optional caption) and a `link`.
    // The photos are AI-made examples. Replace them with the business's own (two WebP copies each, 480 and 960 wide, in public/history/).
    items: [
      {
        year: '2014', title: 'The first service van',
        text: 'One technician visited local workshops to find faults and get equipment running again.',
        paragraphs: ['The business ran from a home garage for its first two years, with parts ordered job by job and the phone answered from the van.'],
        photos: [{ src: '/history/first-service-van-outside-workshop', alt: 'A technician stands beside a white work van outside a small workshop with its roller door half open.', caption: 'The first van outside an early customer\u2019s workshop, 2014.' }],
      },
      {
        year: '2018', title: 'From callouts to regular maintenance',
        text: 'Workshop owners started asking for scheduled checks so repairs could be planned around their working day.',
        points: ['First maintenance agreements signed', 'A second technician and a second van', 'A written checklist for every scheduled visit'],
        photos: [{ src: '/history/technician-doing-scheduled-maintenance-check', alt: 'A technician kneels beside a machine in a workshop, checking it with a torch and ticking a paper checklist.', caption: 'A scheduled maintenance check in a customer\u2019s workshop.' }],
      },
      {
        year: '2022', title: 'A dedicated service coordinator',
        text: 'Customers gained a single contact for bookings, site access and updates while technicians were out on jobs.',
        photos: [
          { src: '/history/service-coordinator-at-office-desk', alt: 'A service coordinator wearing a headset talks on the phone at an office desk with a wall planner behind her.', caption: 'The coordinator\u2019s desk in the new office.' },
          { src: '/history/service-team-in-front-of-two-vans', alt: 'Five team members stand smiling in front of two white work vans in a depot yard.', caption: 'The team in 2022.' },
        ],
        link: { label: 'Meet the team', href: '/about/team/' },
      },
    ],
  },
  visionValues: {
    enabled: true, label: 'Vision and values', title: 'Our values',
    intro: 'The values our people work by, on every site and with every customer.',
    vision: 'To be the service provider our customers trust first, known for safe work, skilled people and lasting results.',
    // Company-level values, written the way a business states them in a capability statement or induction.
    // The six photos are AI-made examples. Replace them with real photos of the business's own people (three WebP copies each, 240, 480 and 640 wide).
    items: [
      { title: 'Safety first', text: 'Nothing we do is worth an injury. We plan every job so our people, our customers and the public go home safe.', photo: '/values/technician-fitting-safety-lockout-tag', photoAlt: 'A technician in safety glasses fits a red lock and tag to a switchboard isolator before starting work.' },
      { title: 'Integrity', text: 'We are honest in what we say, what we quote and what we report, and we do what we said we would do.', photo: '/values/technician-phoning-customer-about-return-visit', photoAlt: 'A technician stands at the back of a work van, on the phone and reading a tablet.' },
      { title: 'Customer focus', text: 'Our success comes from the value we add for our customers. We listen first and keep them informed throughout.', photo: '/values/technician-explaining-fault-to-customer', photoAlt: 'A technician crouched at an open equipment cabinet shows a worn part to a building manager.' },
      { title: 'Respect', text: 'We treat every person, site and property with care, and we leave each workplace as we would want ours left.', photo: '/values/technician-signing-in-at-site-entrance', photoAlt: 'A technician with a tool bag signs in at a building reception desk while the site manager hands over a visitor pass.' },
      { title: 'Teamwork', text: 'We trust and back each other. The best results come from people who share what they know and work as one team.', photo: '/values/two-technicians-working-together', photoAlt: 'Two technicians work together in a plant room, one steadying a pipe while the other tightens a fitting.' },
      { title: 'Continuous improvement', text: 'We invest in training our people and keep looking for a better way to do the work.', photo: '/values/senior-technician-training-apprentice', photoAlt: 'An experienced technician guides an apprentice using a multimeter at a workshop bench.' },
    ],
  },
  downloads: { enabled: false, label: 'Documents', title: 'Company documents', items: [] },
  safety: { enabled: false, label: 'Safety & quality', title: 'Safety and quality', paragraphs: [], principles: [], accreditations: [] },
  careers: { enabled: false, label: 'Careers', title: 'Work with us', paragraphs: [], benefits: [], applyEmail: '', roles: [] },
  gallery: { enabled: false, label: 'Gallery', title: 'Photos of our work', images: [] },
  responsibility: { enabled: false, label: 'Responsibility', title: 'Responsibility', blocks: [] },
  fleet: { enabled: false, label: 'Equipment', title: 'Equipment and plant', groups: [] },
  news: { enabled: true, label: 'News', title: 'Company news', heading: 'Company *news*', intro: 'Updates from the team about our people, services and company information.', cover: null, homeCount: 3 },
  socials: {
    enabled: true,
    label: 'Find us elsewhere',
    items: [],
    exampleIcons: ['Facebook', 'Instagram', 'X', 'Threads', 'YouTube', 'LinkedIn'],
  },
};

export default sections;
