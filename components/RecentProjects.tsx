import Link from 'next/link';
import { LinkedPhotoCard } from './LinkedPhotoCard';
import { Arrow } from './blocks';
import { getProjects, projectImageSrcSet, type Project } from '../lib/projects';

/** One project as a card: photo, where and what, title, summary and a button. The whole card is one link. */
export function ProjectCard({ project: p, heading: Heading = 'h3' }: { project: Project; heading?: 'h2' | 'h3' }) {
  return (
    <LinkedPhotoCard
      href={`/projects/${p.slug}/`}
      image={p.images[0] && (
        <img className="hk-project__image" src={p.images[0].src} srcSet={projectImageSrcSet(p.images[0].src)} sizes="(max-width: 700px) 100vw, 560px" alt={p.images[0].alt} width={960} height={640} loading="lazy" decoding="async" />
      )}
      kind={[p.workType === 'ongoing' ? 'Ongoing service' : 'Completed job', p.location?.trim()].filter(Boolean).join(' · ')}
      heading={Heading}
      title={p.title}
      summary={p.summary}
      action="See the job"
    />
  );
}

/* A single project uses the wide feature card. Multiple projects use the responsive grid. */
export function RecentProjects() {
  const projects = getProjects();
  if (!projects.length) return null;
  return (
    <section className="section" aria-labelledby="hk-projects-title">
      <div className="container">
        <p className="eyebrow reveal">Projects</p>
        <h2 className="reveal" id="hk-projects-title">Recent projects</h2>
        <ul className={`hk-projects${projects.length === 1 ? ' hk-projects--single' : ''}`}>
          {projects.map((p) => <li key={p.slug} className="reveal"><ProjectCard project={p} /></li>)}
        </ul>
        <p className="hk-projects__all reveal"><Link href="/projects/">All projects <Arrow /></Link></p>
      </div>
    </section>
  );
}
