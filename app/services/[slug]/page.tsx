import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow, PageHero } from '../../../components/blocks';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { EnquiryPanel } from '../../../components/EnquiryPanel';
import { copy } from '../../../content/copy';
import { site } from '../../../content/site';
import { company } from '../../../lib/content';
import { on } from '../../../lib/sections';
import { fill, withLinks } from '../../../lib/text';
import { pageMetadata, siteUrl } from '../../../lib/seo';
import { serviceMenu, serviceName, servicePhoto, withoutPlace } from '../../../lib/service-menu';
import { servicePages, servicePagePath, visibleService } from '../../../lib/service-pages';
import { getGuides } from '../../../lib/guides';
import { getProjects } from '../../../lib/projects';
import { getEmployees } from '../../../lib/employees';

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

/** A manufacturer page's heading, e.g. "Independent <name> in <place>". */
function brandHeading(title: string) {
  const name = withoutPlace(title);
  return `${copy.servicePage.brandPrefix} ${name === title ? title : `${name} in ${site.area.place}`}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) notFound();
  return pageMetadata(servicePagePath(slug), page.title, page.description);
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) notFound();
  const relatedServices = serviceMenu[slug].related.filter(visibleService);
  const team = getEmployees().flatMap(member => member.serviceDuties
    .filter(item => item.slug === slug)
    .map(item => ({ member, duty: item.duty })));
  const projects = !on('projects') ? [] : getProjects().filter(project => project.serviceSlug === page.slug || project.alsoServiceSlugs?.includes(page.slug));
  const published = on('guides') && on('serviceGuides') ? getGuides().filter((guide) => guide.status === 'published') : [];
  const guides = (page.guides
    ? page.guides.map((slug) => published.find((guide) => guide.slug === slug)).filter((guide) => guide !== undefined)
    : published.filter((guide) => guide.services.includes(page.serviceId))
  ).slice(0, 3);
  const parents = [{ name: copy.servicePage.breadcrumb, href: '/services/' }];
  if (page.parent && visibleService(page.parent)) parents.push({ name: serviceName(page.parent), href: servicePagePath(page.parent) });
  const photo = servicePhoto(slug);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl(servicePagePath(slug))}#service`,
    name: page.title,
    description: page.description,
    url: siteUrl(servicePagePath(slug)),
    provider: { '@id': `${siteUrl()}#organization` },
    areaServed: { '@type': 'Place', name: site.area.served },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <PageHero centred eyebrow={site.area.label} title={page.brand ? brandHeading(page.title) : page.title} intro={page.intro}>
        <div className="hk-hero__actions">
          <a className="btn" href={company.phoneHref}>Call {company.phone}</a>
          <a className="btn btn--ghost" href="#enquire">{copy.servicePage.enquireButton} <Arrow /></a>
        </div>
      </PageHero>
      <section className="section">
        <div className="container hk-policy hk-policy--centred">
          <Breadcrumbs parents={parents} current={{ name: page.title, href: servicePagePath(slug) }} />
          <div className="hk-policy__body">
            {on('servicePhotos') && <figure className="hk-photo hk-photo--service"><img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 860px) 100vw, 820px" alt={serviceMenu[slug].photoAlt} width={1200} height={800} decoding="async" /></figure>}
            {page.options && <section><h2>{page.options.heading}</h2><div className="hk-options">{page.options.items.map((option) => <div className="hk-option" key={option.title}><h3>{option.title}</h3><p>{withLinks(option.text)}</p></div>)}</div></section>}
            {page.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{withLinks(section.text)}</p></section>)}
            {team.length > 0 && (
              <section aria-labelledby="service-team">
                <h2 id="service-team">Who helps with this service</h2>
                <ul>{team.map(({ member, duty }) => (
                  <li key={member.slug}>
                    <Link href={`/team/${member.slug}/`}>{member.name}, {member.role}</Link>{member.example && ' (sample profile)'}
                    <p>{duty}</p>
                  </li>
                ))}</ul>
              </section>
            )}
            <h2>What to include in your enquiry</h2>
            <ul>{page.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2>Common questions</h2>
            <div className="hk-faq">
              {page.questions.map((item, index) => {
                const opening = item.answer.match(/^(Yes|No)[.!?,](?:\s+|$)/);
                const verdict = opening?.[1];
                const explanation = opening ? item.answer.slice(opening[0].length) : item.answer;
                return (
                  <details className="hk-faq__item" key={item.question} open={index === 0}>
                    <summary><h3>{item.question}</h3><span className="hk-faq__toggle" aria-hidden="true" /></summary>
                    <div className={verdict ? 'hk-faq__answer hk-faq__answer--marked' : 'hk-faq__answer'}>
                      {verdict && <>
                        <svg className="hk-faq__mark" aria-hidden="true" viewBox="0 0 16 16" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{verdict === 'Yes' ? <path d="M2.5 8.5l3.5 3.5L13.5 4.5" /> : <path d="M4 4l8 8M12 4l-8 8" />}</svg>
                        <strong className="hk-faq__verdict">{verdict}</strong>
                      </>}
                      {explanation && <p>{withLinks(explanation)}</p>}
                    </div>
                  </details>
                );
              })}
            </div>
            {guides.length > 0 && <nav aria-label={copy.servicePage.guidesLabel}><h2>{copy.servicePage.guidesTitle}</h2><ul className="hk-links">{guides.map((guide) => <li key={guide.slug}><Link href={`/guides/${guide.slug}/`}>{guide.title} <Arrow /></Link></li>)}</ul></nav>}
            {projects.length > 0 && <nav aria-label="Related projects"><h2>Projects using this service</h2><ul className="hk-links">{projects.map(project => <li key={project.slug}><Link href={`/projects/${project.slug}/`}>{project.title} <Arrow /></Link></li>)}</ul></nav>}
            {/* Manufacturer pages say plainly that the business is not the manufacturer. */}
            {page.brand && <p className="hk-brand-notice">{fill(copy.servicePage.brandNotice, { brand: page.brand })}</p>}
            {/* Three services close to this one. The header menu already links every service page from every page. */}
            {/* A business with one service has nothing to relate it to, so the block is left out. */}
            {relatedServices.length > 0 && <nav aria-label={copy.servicePage.relatedLabel}>
              <h2>{copy.servicePage.relatedTitle}</h2>
              <ul className="hk-related">
                {relatedServices.map((item) => {
                  const related = servicePhoto(item);
                  return <li key={item}><Link href={servicePagePath(item)}>{on('servicePhotos') && <img src={related.src} srcSet={related.srcSet} sizes="(max-width: 639px) 112px, 260px" alt="" width={1200} height={800} loading="lazy" decoding="async" />}<span>{serviceName(item)} <Arrow /></span></Link></li>;
                })}
              </ul>
              <p className="hk-related__all"><Link href="/services/">{copy.servicePage.allLink} <Arrow /></Link></p>
            </nav>}
          </div>
        </div>
      </section>
      {/* The enquiry form sits on the page itself, so visitors do not leave for /contact. */}
      <section className="section hk-service-enquiry" aria-label="Enquire about this service">
        <EnquiryPanel service={page.serviceId} page={{ slug: page.slug, title: page.title }} formId="enquire" />
      </section>
    </>
  );
}
