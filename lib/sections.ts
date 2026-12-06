import type { Employee } from './employees';
import type { Client } from './content';
import data from '../content/sections';

/* Optional website sections. Every section has `enabled`; set it to false to remove the section
   from pages, menus, the footer and the sitemap. Content for each section lives in content/sections.ts
   (the starter's sections) or the other content files (the sections this site added).
   Images and files are paths under public/, e.g. "/photos/job-1.jpg". */

export type SocialName = 'Facebook' | 'Instagram' | 'X' | 'Threads' | 'YouTube' | 'LinkedIn';
/** One year (or span of years) on the company history page. Only `year` and `title` are required. */
export interface HistoryItem {
  year: string;
  title: string;
  /** Opening sentence or two. */
  text?: string;
  /** Further paragraphs, for a year with a longer story. */
  paragraphs?: string[];
  /** Short dot points: jobs won, people who joined, equipment bought. */
  points?: string[];
  /** `src` is the path without size or extension: `/history/name` serves `name-480.webp` and `name-960.webp`. */
  photos?: { src: string; alt: string; caption?: string }[];
  /** A link to something on the site that belongs to this year, such as a project or a person's profile. */
  link?: { label: string; href: string };
}

export interface Img {
  src: string;
  alt: string;
  caption?: string;
}
export interface Toggle {
  enabled: boolean;
}
export interface Copy extends Toggle {
  label: string;
  title: string;
  intro?: string;
}

export interface Sections {
  suppliers?: Copy & { items: {
    slug: string;
    name: string;
    supplies: string;
    logo?: Client['logo'];
    services: string[];
    website?: string;
    listing?: { label: string; href: string };
    example?: boolean;
  }[] };
  /** The one-page fact sheet at /about/capability-statement/. Everything except `summary` is optional. */
  capabilityStatement?: Toggle & {
    summary: string;
    /** Public path of an approved PDF in public/documents/. */
    pdf?: string;
    /** Year the business started trading, as printed: "2014". */
    established?: string;
    /** How big the team is, in the business's own words: "12 staff, 8 in the field". */
    teamSize?: string;
    /** The person a buyer should ring. Without one, the main phone and email are shown. */
    contact?: { name: string; role?: string; phone?: string; email?: string };
    /** How many recent projects to list. Default 4. */
    projectCount?: number;
    /** Printed on the cover as "2026 edition". Defaults to the year the site was last built. */
    edition?: string;
    /** Four or five photos across the foot of the cover. `src` is the path without size or extension, served as `-480.webp` and `-640.webp`. */
    photos?: { src: string; alt: string }[];
  };
  /* ----- Sections added from the example business ----- */
  /** Large logo at the top of the home hero. */
  heroLogo: Toggle;
  /** The photo beside the home hero copy (copy.home.heroPhoto). */
  heroArt: Toggle;
  /** Short facts under the home hero buttons. */
  heroFacts: Toggle;
  /** Services grouped into channels on the home page, with an optional urgent call strip. */
  channels: Toggle & { urgentStrip: boolean };
  /** Home-page about teaser with a photo. */
  homeAbout: Toggle;
  /** Numbered list on the home page (content/business.ts `directory`). */
  directory: Toggle;
  /** Guide list at the foot of each service page. */
  serviceGuides: Toggle;
  /** "Need a hand?" box at the end of each guide. */
  guideHelp: Toggle;
  /** One detailed profile with a career timeline on About. */
  teamProfile: Toggle;
  /** Service photos on the services page, service pages and related cards. */
  servicePhotos: Toggle;
  /** Service pages that name a manufacturer, with the independence notice. */
  brandPages: Toggle;
  /** The business's own privacy policy and terms of service pages. */
  businessPolicies: Toggle;

  /* ----- Sections from the service-business starter ----- */
  /** Projects pages, home teaser, menu link and service page links. */
  projects: Toggle;
  /** Client logo carousel on the home page. */
  clients: Toggle;
  /** Guides pages, menu link and guide lists. */
  guides: Toggle;
  /** Scrolling strip of sectors under the home hero (content/business.ts `sectors`). */
  industries: Toggle;
  /** A line staffed around the clock. Shows above the header, in the footer and on the contact page. */
  emergency: Toggle & { label: string; phone: string; tel: string; text: string };
  /** Public credentials shown on Home and About. Only ABN and licence numbers appear in the footer. */
  licences: Toggle & {
    abn?: string;
    intro?: string;
    /** `issuer` is the body that granted it, with the state where that matters. `scope` is the class or the work it covers.
        `href` is the public register page where a customer can check it. */
    items: { label: string; issuer?: string; number?: string; holder?: string; scope?: string; expiry?: string; logo?: string; href?: string }[];
    memberships?: { organisation: string; type: string; holder: string; logo?: string; href?: string }[];
    insurance?: {
      cover: string;
      insured: string;
      insurer?: string;
      limit?: string;
      expiry?: string;
      certificateUrl?: string;
    }[];
  };
  /** Suburbs or regions served: about and contact pages. List areas; do not create a page per suburb. */
  serviceAreas: Copy & { areas: string[] };
  testimonials: Copy & { items: { quote: string; name: string; role?: string }[] };
  /** Team members with optional photos and bios, on About and Careers. */
  team: Copy & {
    members: Employee[];
    profileNote?: string;
    /** Words on the bar under the home page team cards that leads to the Our team page. Leave it out to hide the bar. */
    all?: string;
    /** Words in front of a person's location on their card and profile. */
    basedIn?: string;
    /** The order group headings appear in on the Our team page. */
    groups?: string[];
    /** The order location headings appear in. Only shown once people are spread over two or more. */
    locations?: string[];
  };
  awards: Copy & { items: { year: string; title: string; detail?: string }[] };
  /** Oldest milestone first. */
  history: Copy & { items: HistoryItem[] };
  /** `photo` is the path without size or extension: `/values/name` serves `name-240.webp`, `name-480.webp` and `name-640.webp`. `photoAlt` says what the photo shows. */
  visionValues?: Copy & { vision: string; items: { title: string; text: string; photo?: string; photoAlt?: string }[] };
  downloads: Copy & { items: { title: string; description?: string; file: string; size?: string }[] };
  safety: Copy & {
    paragraphs: string[];
    principles: { title: string; text: string }[];
    accreditations: { name: string; detail?: string; reference?: string; logo?: string }[];
  };
  careers: Copy & {
    paragraphs: string[];
    benefits: string[];
    applyEmail: string;
    roles: { title: string; location?: string; type?: string; summary: string }[];
    apprenticeships?: { title: string; paragraphs: string[]; points?: string[]; image?: Img };
  };
  gallery: Copy & { images: Img[] };
  responsibility: Copy & {
    blocks: { id: string; label: string; title: string; paragraphs: string[]; points?: string[]; image?: Img }[];
  };
  /** Equipment or plant catalogue: /fleet/ and /fleet/<slug>/. */
  fleet: Copy & {
    groups: {
      title: string;
      intro?: string;
      items: { slug: string; name: string; summary: string; description?: string[]; image?: Img; models?: string[]; features?: string[] }[];
    }[];
  };
  /** Company news from content/news/*.md: /news/ and /news/<slug>/. */
  news: Copy & { homeCount: number; /** Page heading; *words* show in the accent colour. Falls back to the title. */ heading?: string; /** Optional picture above the list: { src, alt, width, height, caption? }. */ cover?: { src: string; alt: string; width: number; height: number; caption?: string } | null };
  /** Footer row of profile links, also listed as sameAs in the structured data. Icons in public/socials/. */
  socials: Toggle & { label: string; items: { name: SocialName; href: string }[]; exampleIcons?: SocialName[] };
}

export const sections: Sections = data;
export type SectionKey = keyof Sections;
export const on = (key: SectionKey) => sections[key]?.enabled ?? false;

/** Pages that exist only while their section is enabled, in menu order. */
export const sectionPages = [
  { key: 'safety', href: '/safety' },
  { key: 'careers', href: '/careers' },
  { key: 'gallery', href: '/gallery' },
  { key: 'responsibility', href: '/responsibility' },
  { key: 'news', href: '/news' },
] as const satisfies readonly { key: SectionKey; href: string }[];
/** The enabled ones, each with the menu label its section gives in content/sections.ts. */
export const enabledPages = () => sectionPages.filter((p) => on(p.key)).map((p) => ({ ...p, label: sections[p.key].label }));

/** The headed groups on the one Licences page, in the order they appear. Empty groups are left out. */
export function credentialGroups() {
  const s = sections.licences;
  if (!s.enabled) return [];
  return [
    { id: 'licences', title: 'Licences and registrations', available: s.items.length || s.abn?.trim() },
    { id: 'memberships', title: 'Memberships and accreditations', available: s.memberships?.length },
    { id: 'insurance', title: 'Insurance', available: s.insurance?.length },
  ].filter(g => g.available).map(({ id, title }) => ({ id, title }));
}

/** Licences, memberships and insurance share one About page; each is a headed group on it. */
export function credentialPages() {
  const groups = credentialGroups().map(g => g.id);
  if (!groups.length) return [];
  const label = groups.includes('insurance')
    ? (groups.length === 1 ? 'Insurance' : 'Licences and insurance')
    : (groups.includes('memberships') && groups.includes('licences') ? 'Licences and memberships' : groups[0] === 'memberships' ? 'Memberships' : 'Licences');
  return [{ slug: 'licences', label, description: 'The licences, registrations, memberships and insurance this business holds, with the name on each record.' }];
}

export const aboutPath = (slug: string) => `/about/${slug}/`;

export function getSuppliers() {
  const s = sections.suppliers;
  return s?.enabled ? s.items : [];
}

export function aboutPages() {
  const statement = sections.capabilityStatement;
  const { history, visionValues } = sections;
  return [
    ...(on('team') && sections.team.members.length ? [{ slug: 'team', label: sections.team.label, description: sections.team.intro || 'Meet the people who work here.' }] : []),
    ...(history.enabled && history.items.length ? [{ slug: 'history', label: history.label, description: history.intro || history.title }] : []),
    ...(visionValues?.enabled && (visionValues.vision.trim() || visionValues.items.length) ? [{ slug: 'vision-and-values', label: visionValues.label, description: visionValues.intro || visionValues.title }] : []),
    ...credentialPages(),
    ...(sections.suppliers && getSuppliers().length ? [{ slug: 'suppliers', label: sections.suppliers.label, description: sections.suppliers.intro || sections.suppliers.title }] : []),
    ...(statement?.enabled && statement.summary.trim() ? [{ slug: 'capability-statement', label: 'Capability statement', description: statement.summary }] : []),
  ];
}

export function credentialsTitle() {
  return credentialPages()[0]?.label ?? null;
}

/** Trade licence numbers appear beside the copyright in the footer. */
export function licenceLine() {
  if (!on('licences')) return '';
  return sections.licences.items.filter(l => l.number).map(l =>
    `${l.label} ${l.number}${l.holder ? ` (${l.holder})` : ''}`
  ).join(' · ');
}

/** Profile URLs for structured data. */
export const socialProfiles = () => (on('socials') ? sections.socials.items.map((s) => s.href) : []);

if (on('socials') && sections.socials.items.some((s) => new URL(s.href).pathname.replace(/\/$/, '') === '')) {
  throw new Error('Replace the social links (platform home pages) with the business profile URLs, or set socials.enabled to false.');
}
