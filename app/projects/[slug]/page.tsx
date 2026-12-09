import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow, PageHero } from '../../../components/blocks';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { EnquiryPanel } from '../../../components/EnquiryPanel';
import { company } from '../../../lib/content';
import { getProject, getProjects, projectDateLabel, projectImageSrcSet } from '../../../lib/projects';
import { servicePages, servicePagePath } from '../../../lib/service-pages';
import { serviceName } from '../../../lib/service-menu';
import { on } from '../../../lib/sections';
import { copy } from '../../../content/copy';
import { pageMetadata } from '../../../lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  const projects = on('projects') ? getProjects() : [];
  return projects.length ? projects.map(project => ({ slug: project.slug })) : [{ slug: 'none' }];
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = on('projects') ? getProject((await params).slug) : undefined;
  if (!project) return {};
  const location = project.location?.trim();
  const title = location && !project.title.toLowerCase().includes(location.toLowerCase())
    ? `${project.title} – ${location}` : project.title;
  return pageMetadata(`/projects/${project.slug}/`, title, project.summary, !project.example);
}

export default async function ProjectDetail({ params }: Props) {
  const project = on('projects') ? getProject((await params).slug) : undefined;
  if (!project) notFound();
  const service = servicePages.find(service => service.slug === project.serviceSlug)!;
  return <>
    <PageHero centred eyebrow={project.example ? 'Example project layout' : project.location || 'Our work'} title={project.title} intro={project.summary}>
      <div className="hk-hero__actions">
        <a className="btn" href={company.phoneHref}>Call {company.phone}</a>
        <a className="btn btn--ghost" href="#enquire">Enquire about similar work <Arrow /></a>
      </div>
    </PageHero>
    <section className="section"><div className="container hk-policy hk-policy--centred">
      <Breadcrumbs
        parents={[{ name: 'Projects', href: '/projects/' }]}
        current={{ name: project.title, href: `/projects/${project.slug}/` }}
      />
      <div className="hk-policy__body">
        {project.example && <p className="hk-draft-banner">This is an example layout, not a completed customer job.</p>}
        <p className="eyebrow">{project.workType === 'ongoing' ? 'Ongoing service' : 'Completed work'}{project.published && <> · Published <time dateTime={project.published}>{projectDateLabel(project.published)}</time></>}</p>
        {project.customer?.name && <section aria-labelledby="project-customer">
          <h2 id="project-customer">Customer</h2>
          <p>{project.customer.website
            ? <a href={project.customer.website}>{project.customer.name}</a>
            : project.customer.name}</p>
        </section>}
        <h2>{project.workType === 'ongoing' ? 'What the site needs' : 'The problem'}</h2><p>{project.problem}</p>
        <h2>{project.workType === 'ongoing' ? 'Our service scope' : 'The work'}</h2><p>{project.work}</p>
        {project.images.length > 0 && <div className="starter-project-gallery">{project.images.map(image => <figure key={image.src}><img className="starter-project-image" src={image.src} srcSet={projectImageSrcSet(image.src)} sizes="(max-width: 860px) 100vw, 820px" alt={image.alt} width={960} height={1280} loading="lazy" decoding="async" />{image.caption && <figcaption>{image.caption}</figcaption>}</figure>)}</div>}
        <h2>{project.workType === 'ongoing' ? 'The service arrangement' : 'The outcome'}</h2><p>{project.outcome}</p>
        <aside className="hk-article__help">
          <h2>{project.enquiryCopy?.heading ?? 'Need similar work?'}</h2>
          <p>{project.enquiryCopy?.body ?? copy.projects.helpPrompt}</p>
          {project.enquiryCopy?.areaLink && (
            <p><a href={project.enquiryCopy.areaLink.href}>{project.enquiryCopy.areaLink.label}</a></p>
          )}
          <p>Call {company.name} on <a href={company.phoneHref}>{company.phone}</a>.</p>
          <Link className="btn" href={servicePagePath(service.slug)}>{serviceName(service.slug)} <Arrow /></Link>
        </aside>
      </div>
    </div></section>
    <section className="section" aria-label="Enquire about similar work"><EnquiryPanel service={service.serviceId} formId="enquire" /></section>
  </>;
}
