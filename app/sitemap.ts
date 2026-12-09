import { IS_TEMPLATE_DEMO } from '../lib/demo';
import type { MetadataRoute } from 'next';
import { getProjects } from '../lib/projects';
import { getGuides, MIN_PUBLISHED, publishedCount } from '../lib/guides';
import { getEmployees } from '../lib/employees';
import { getNews } from '../lib/news';
import { aboutPages, aboutPath, enabledPages, on, sections } from '../lib/sections';
import { siteUrl } from '../lib/seo';
import { servicePages, servicePagePath } from '../lib/service-pages';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_TEMPLATE_DEMO) return [];
  const pages = ['/', '/services/'];
  if (on('projects')) pages.push('/projects/');
  pages.push('/about/', '/contact/', '/privacy/');
  pages.push(...aboutPages().map(p => aboutPath(p.slug)));
  if (on('businessPolicies')) pages.push('/privacy-policy/');
  pages.push('/terms/');
  if (on('businessPolicies')) pages.push('/terms-of-service/');
  pages.push('/accessibility/', '/cookies/');
  const guides = on('guides') ? getGuides().filter((g) => g.status === 'published') : [];
  if (on('projects')) pages.push(...getProjects().map(project => `/projects/${project.slug}/`));
  pages.push(...getEmployees().filter(member => !member.example).map(member => `/team/${member.slug}/`));
  pages.push(...servicePages.map((page) => servicePagePath(page.slug)));
  pages.push(...enabledPages().map((p) => `${p.href}/`));
  if (on('fleet')) pages.push('/fleet/', ...sections.fleet.groups.flatMap((g) => g.items).map((i) => `/fleet/${i.slug}/`));
  pages.push(...getNews().map((a) => `/news/${a.slug}/`));
  if (on('guides') && publishedCount() >= MIN_PUBLISHED) pages.push('/guides/');
  return [
    ...pages.map((path) => ({ url: siteUrl(path) })),
    ...guides.map((g) => ({ url: siteUrl(`/guides/${g.slug}/`), ...(g.updated ? { lastModified: g.updated } : {}) })),
  ];
}
