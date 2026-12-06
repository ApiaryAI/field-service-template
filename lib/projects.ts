import projectData from '../content/projects.json';
import { servicePages } from './service-pages';

export interface Project {
  slug: string;
  title: string;
  summary: string;
  location: string;
  /** Customer attribution published with this particular job. */
  customer?: { name: string; website?: string };
  serviceSlug: string;
  enquiryCopy?: {
    heading: string;
    body: string;
    areaLink?: { label: string; href: string };
  };
  /** Other service pages that list this project; serviceSlug stays the main one. */
  alsoServiceSlugs?: string[];
  problem: string;
  work: string;
  outcome: string;
  status: 'draft' | 'published';
  workType: 'completed' | 'ongoing';
  example: boolean;
  /** Day the page was published, as "YYYY-MM-DD". Shown on the page when present. */
  published?: string;
  images: { src: string; alt: string; caption?: string }[];
}

/** Each project photo has two WebP copies beside it (820 and 1640 wide); the JPEG in `src` is the fallback. */
export function projectImageSrcSet(src: string): string {
  const base = src.replace(/\.jpe?g$/, '');
  return `${base}-820.webp 820w, ${base}-1640.webp 1640w`;
}

/** The site displays published, genuine project records only. */
export function getProjects(): Project[] {
  const projects = projectData as Project[];
  const slugs = new Set<string>();
  for (const project of projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
      throw new Error('Project slugs must be unique, lowercase words separated by hyphens.');
    }
    slugs.add(project.slug);
    if (!['completed', 'ongoing'].includes(project.workType)) {
      throw new Error(`Project ${project.slug} must be completed work or an ongoing service project.`);
    }
    if (!servicePages.some(service => service.slug === project.serviceSlug)) {
      throw new Error(`Project ${project.slug} must link to an existing service page.`);
    }
    if (!project.title || !project.summary || !project.problem || !project.work || !project.outcome) {
      throw new Error(`Project ${project.slug} needs a title, summary, problem, work and outcome.`);
    }
    if (project.published !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(project.published)) {
      throw new Error(`Project ${project.slug} published date must be YYYY-MM-DD.`);
    }
    for (const image of project.images) {
      if (!image.src.startsWith('/projects/') || image.src.includes('..') || !image.alt) {
        throw new Error(`Project ${project.slug} photos need a local /projects/ path and alternative text.`);
      }
    }
  }
  return projects.filter(project => project.status === 'published' && !project.example);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2026-11-30" as "30 November 2026". */
export function projectDateLabel(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

export const getProject = (slug: string) => getProjects().find(project => project.slug === slug);

/** Keep one case study per job. Use the published location to organise the project index. */
export function projectsByLocation(projects: Project[]) {
  const locations = new Map<string, { location: string; jobs: Project[] }>();
  for (const project of projects) {
    const location = project.location?.trim() || '';
    const key = location.toLowerCase();
    const group = locations.get(key);
    if (group) group.jobs.push(project);
    else locations.set(key, { location, jobs: [project] });
  }
  return [...locations.values()].sort((a, b) =>
    Number(!a.location) - Number(!b.location) || a.location.localeCompare(b.location, 'en-AU')
  );
}
