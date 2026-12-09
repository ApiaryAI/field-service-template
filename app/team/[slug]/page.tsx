import { contactHref } from '../../../lib/demo';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEmployees } from '../../../lib/employees';
import { pageMetadata, siteUrl } from '../../../lib/seo';
import { company } from '../../../lib/content';
import { serviceName } from '../../../lib/service-menu';
import { servicePagePath } from '../../../lib/service-pages';
import { CareerTimeline, EmployeePortrait } from '../../../components/Team';
import { sections } from '../../../lib/sections';

export const dynamicParams = false;

export function generateStaticParams() {
  const members = getEmployees();
  return members.length ? members.map(({ slug }) => ({ slug })) : [{ slug: 'none' }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const member = getEmployees().find(employee => employee.slug === slug);
  if (!member) notFound();
  return pageMetadata(`/team/${slug}/`, `${member.name} – ${member.role}`, member.bio || `Meet ${member.name}, ${member.role}.`, !member.example);
}

export default async function EmployeePage({ params }: Props) {
  const { slug } = await params;
  const member = getEmployees().find(employee => employee.slug === slug);
  if (!member) notFound();
  const url = siteUrl(`/team/${slug}/`);
  const topics = member.serviceDuties.flatMap(item => item.specialism ? [item.specialism] : []);
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url + '#profile',
    url,
    mainEntity: {
      '@type': 'Person',
      '@id': url + '#person',
      url,
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      telephone: member.phone,
      email: member.email,
      worksFor: { '@id': siteUrl() + '#organization' },
      ...(topics.length && { knowsAbout: topics }),
      ...(member.photo && !member.example && { image: new URL(member.photo, siteUrl()).href }),
    },
    ...(member.serviceDuties.length && {
      mentions: member.serviceDuties.map(item => ({ '@id': siteUrl(servicePagePath(item.slug)) + '#service' })),
    }),
  };
  return (
    <section className="section hk-team-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
      <div className="container">
        <Link className="hk-back" href="/about/team/">← Meet the team</Link>
        <article className="hk-team__card" aria-labelledby="employee-name">
          <div className="hk-team__portrait"><EmployeePortrait member={member} /></div>
          <div className="hk-team__body">
            <p className="eyebrow">{member.role} · {company.name}</p>
            <h1 id="employee-name">{member.name}</h1>
            {member.location && <p className="hk-team__place">{sections.team.basedIn ?? 'Based in'} {member.location}</p>}
            {member.bio && <p className="hk-team__summary">{member.bio}</p>}
            {(member.phone || member.email) && (
              <section aria-labelledby="employee-contact">
                <h2 id="employee-contact" className="hk-team__subhead">{member.example ? 'Example contact details' : 'Contact details'}</h2>
                <dl className="hk-contact hk-contact--compact">
                  {member.phone && <div><dt>Work phone</dt><dd><a href={contactHref(`tel:${member.phone.replace(/[\s().-]/g, '')}`)}>{member.phone}</a></dd></div>}
                  {member.email && <div><dt>Work email</dt><dd><a href={contactHref(`mailto:${member.email}`)}>{member.email}</a></dd></div>}
                </dl>
              </section>
            )}
            {member.serviceDuties.length > 0 && (
              <section aria-labelledby="employee-services">
                <h2 id="employee-services" className="hk-team__subhead">Service responsibilities</h2>
                <ul className="hk-team__duties">{member.serviceDuties.map(item => (
                  <li key={item.slug}>
                    <Link href={servicePagePath(item.slug)}>{item.specialism || serviceName(item.slug)}</Link>
                    <p>{item.duty}</p>
                  </li>
                ))}</ul>
              </section>
            )}
            {member.career?.length ? (
              <section aria-labelledby="career-title">
                <h2 id="career-title" className="hk-team__subhead">Work history</h2>
                <CareerTimeline entries={member.career} label="career-title" />
              </section>
            ) : null}
            {member.enjoys && (
              <section aria-labelledby="enjoys-title">
                <h2 id="enjoys-title" className="hk-team__subhead">What I enjoy about the work</h2>
                <p className="hk-team__summary">“{member.enjoys}”</p>
              </section>
            )}
            {sections.team.profileNote && <p className="hk-muted">{sections.team.profileNote}</p>}
          </div>
        </article>
      </div>
    </section>
  );
}
