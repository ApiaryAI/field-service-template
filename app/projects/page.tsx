import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cta, PageHero } from '../../components/blocks';
import { ProjectCard } from '../../components/RecentProjects';
import { copy } from '../../content/copy';
import { getProjects, projectsByLocation } from '../../lib/projects';
import { on } from '../../lib/sections';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('/projects/', copy.projects.title, copy.projects.description);

export default function Projects() {
  if (!on('projects')) notFound();
  const projects = getProjects();
  return <>
    <PageHero eyebrow={copy.projects.eyebrow} title={copy.projects.title} intro={copy.projects.intro} />
    <section className="section"><div className="container">
      {projects.length ? projectsByLocation(projects).map(({ location, jobs }) => (
        <section className="hk-project-area" key={location}>
          <h2>{location || 'Other projects'}</h2>
          <ul className={`hk-projects hk-projects--listing${jobs.length === 1 ? ' hk-projects--single' : ''}`}>
            {jobs.map(project => <li key={project.slug}><ProjectCard project={project} /></li>)}
          </ul>
        </section>
      )) : <p>Project stories will be added here. <Link href="/services/">Explore our services</Link> or <Link href="/contact/">tell us about your project</Link>.</p>}
    </div></section>
    <Cta />
  </>;
}
