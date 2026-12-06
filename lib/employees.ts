import { on, sections } from './sections';
import { visibleService } from './service-pages';

export interface Employee {
  slug?: string;
  name: string;
  role: string;
  /** The part of the business this person belongs to, such as Leadership, Technicians or Office. */
  group?: string;
  /** Where this person is based, such as a state or depot. Leave it out for people who cover every location. */
  location?: string;
  phone?: string;
  email?: string;
  example?: boolean;
  serviceDuties?: { slug: string; duty: string; specialism?: string }[];
  bio?: string;
  photo?: string;
  photoSrcSet?: string;
  career?: { years: string; role?: string; employer?: string }[];
  enjoys?: string;
}

/** Existing team entries can use a name-derived slug. Set one explicitly to keep a profile URL stable. */
export function getEmployees() {
  const used = new Set<string>();
  return (on('team') ? sections.team.members : []).map(member => {
    const slug = member.slug ?? member.name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || used.has(slug)) {
      throw new Error(`Give ${member.name} a unique, lowercase employee slug in the team content.`);
    }
    used.add(slug);
    const serviceDuties = (member.serviceDuties ?? []).filter(item => visibleService(item.slug));
    return { ...member, slug, serviceDuties };
  });
}

type Member = ReturnType<typeof getEmployees>[number];
export interface TeamGroup { name?: string; members: Member[] }
export interface TeamPlace { location?: string; groups: TeamGroup[] }

/** Names in the order set in content/sections.ts, then any others in the order they first appear. */
function inOrder(used: (string | undefined)[], preferred: string[] = []) {
  const names = [...new Set(used.filter((name): name is string => Boolean(name)))];
  return [...preferred.filter(name => names.includes(name)), ...names.filter(name => !preferred.includes(name))];
}

/** The team arranged for the Our team page. A heading is only worth showing when it separates people, so
    a business with one group gets no group headings and a business with one location gets no location
    headings. People with no location (usually the owners) come first, then each location in turn. */
export function getTeamLayout(): TeamPlace[] {
  const members = getEmployees();
  const groups = inOrder(members.map(member => member.group), sections.team.groups);
  const locations = inOrder(members.map(member => member.location), sections.team.locations);
  const byGroup = (people: Member[]): TeamGroup[] => {
    if (groups.length < 2) return people.length ? [{ members: people }] : [];
    return [undefined, ...groups]
      .map(name => ({ name, members: people.filter(member => (member.group || undefined) === name) }))
      .filter(group => group.members.length);
  };
  if (locations.length < 2) return [{ groups: byGroup(members) }];
  return [undefined, ...locations]
    .map(location => ({ location, groups: byGroup(members.filter(member => (member.location || undefined) === location)) }))
    .filter(place => place.groups.length);
}
