import { contactHref } from '../../../lib/demo';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { PageHero } from '../../../components/blocks';
import { PrintButton } from '../../../components/PrintButton';
import { getProjects } from '../../../lib/projects';
import { CredentialCards, EmployeeCards, HistoryTimeline, SupplierCards } from '../../../components/Sections';
import { site } from '../../../content/site';
import { sectors, services } from '../../../lib/content';
import { aboutPages, aboutPath, credentialPages, sections } from '../../../lib/sections';
import { pageMetadata } from '../../../lib/seo';
import { mainServicePage, servicePagePath } from '../../../lib/service-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  const pages = aboutPages();
  return pages.length ? pages.map(p => ({ topic: p.slug })) : [{ topic: 'none' }];
}

type Props = { params: Promise<{ topic: string }> };

function getTopic(topic: string) {
  return aboutPages().find(p => p.slug === topic) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const page = getTopic((await params).topic);
  return pageMetadata(aboutPath(page.slug), page.label, page.description);
}

function CapabilityStatement() {
  const statement = sections.capabilityStatement;
  const licences = sections.licences.enabled ? sections.licences : null;
  const abn = licences?.abn?.trim();
  const projects = getProjects().slice(0, statement?.projectCount ?? 4);
  const contact = statement?.contact;
  const phone = contact?.phone ?? site.phone;
  const email = contact?.email ?? site.email;
  const facts = [
    { label: 'Trading name', value: site.name },
    { label: 'Legal entity', value: site.legalName },
    { label: 'ABN', value: abn },
    { label: 'Established', value: statement?.established },
    { label: 'Team', value: statement?.teamSize },
    { label: 'Service area', value: site.area.served },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));
  const credentials = [
    ...(licences?.items ?? []).map(l => ({ type: 'Licence', name: l.label, detail: [l.issuer, l.number && `No. ${l.number}`, l.scope].filter(Boolean).join(' · '), holder: l.holder })),
    ...(licences?.insurance ?? []).map(p => ({ type: 'Insurance', name: p.cover, detail: [p.insurer, p.limit, p.expiry && `Expires ${p.expiry}`].filter(Boolean).join(' · '), holder: p.insured })),
  ];
  const memberships = licences?.memberships ?? [];
  const edition = statement?.edition ?? String(new Date().getFullYear());
  const photos = statement?.photos ?? [];
  return <article className="hk-cap">
    <header className="hk-cap__cover">
      <div className="container">
        <p className="hk-cap__running"><span>{site.name}</span><span>Capability statement</span><span>{edition} edition</span></p>
        <h1>Capability <span>statement</span></h1>
        {statement?.summary && <p className="hk-cap__lede">{statement.summary}</p>}
      </div>
      {photos.length > 0 && <ul className="hk-cap__strip">{photos.map(photo => (
        <li key={photo.src}><img src={`${photo.src}-480.webp`} srcSet={`${photo.src}-480.webp 480w, ${photo.src}-640.webp 640w`}
          sizes="(max-width: 760px) 50vw, 20vw" width={480} height={320} alt={photo.alt} decoding="async" /></li>
      ))}</ul>}
    </header>

    <section className="hk-cap__sheet" aria-labelledby="cap-overview">
      <div className="container hk-cap__grid">
        <h2 id="cap-overview">Company overview</h2>
        <dl className="hk-cap__facts">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
      </div>
    </section>

    <section className="hk-cap__sheet hk-cap__sheet--pale" aria-labelledby="cap-services">
      <div className="container hk-cap__grid">
        <h2 id="cap-services">What we do</h2>
        <ol className="hk-cap__services">{services.map(service => (
          <li key={service.id}>
            <h3><Link href={servicePagePath(mainServicePage(service.id).slug)}>{service.title}</Link></h3>
            <p>{service.summary}</p>
          </li>
        ))}</ol>
      </div>
    </section>

    {sectors.length > 0 && <section className="hk-cap__sheet" aria-labelledby="cap-sectors">
      <div className="container hk-cap__grid">
        <h2 id="cap-sectors">Who we work for</h2>
        <ul className="hk-cap__sectors">{sectors.map(sector => <li key={sector}>{sector}</li>)}</ul>
      </div>
    </section>}

    {credentials.length > 0 && <section className="hk-cap__sheet hk-cap__sheet--pale" aria-labelledby="cap-credentials">
      <div className="container hk-cap__grid">
        <h2 id="cap-credentials">Licences and insurance</h2>
        <div>
          <div className="hk-cap__scroll">
            <table className="hk-cap__table">
              <thead><tr><th scope="col">Type</th><th scope="col">Held</th><th scope="col">Details</th><th scope="col">Name on record</th></tr></thead>
              <tbody>{credentials.map(row => (
                <tr key={[row.type, row.name, row.holder].join('|')}><td>{row.type}</td><th scope="row">{row.name}</th><td>{row.detail || '–'}</td><td>{row.holder || '–'}</td></tr>
              ))}</tbody>
            </table>
          </div>
          {memberships.length > 0 && <p className="hk-cap__members"><strong>Memberships</strong> {memberships.map(m => m.organisation).join(' · ')}</p>}
        </div>
      </div>
    </section>}

    {projects.length > 0 && <section className="hk-cap__sheet" aria-labelledby="cap-projects">
      <div className="container hk-cap__grid">
        <h2 id="cap-projects">Recent projects</h2>
        <ul className="hk-cap__projects">{projects.map(project => (
          <li key={project.slug}>
            <p className="hk-cap__where">{[project.location, project.customer?.name].filter(Boolean).join(' · ')}</p>
            <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3>
            <p>{project.summary}</p>
          </li>
        ))}</ul>
      </div>
    </section>}

    <section className="hk-cap__sheet hk-cap__sheet--dark" aria-labelledby="cap-contact">
      <div className="container hk-cap__grid">
        <h2 id="cap-contact">Business enquiries</h2>
        <div className="hk-cap__contact">
          <a className="hk-cap__phone" href={contactHref(`tel:${phone.replace(/[\s().-]/g, '')}`)}>{phone}</a>
          <p><a href={contactHref(`mailto:${email}`)}>{email}</a></p>
          {contact && <p className="hk-cap__person">{contact.name}{contact.role && <span>, {contact.role}</span>}</p>}
          <p className="hk-cap__actions">
            {statement?.pdf && <a className="btn" href={statement.pdf} download>Download PDF</a>}
            <PrintButton className="btn btn--ghost hk-cap__print" />
          </p>
        </div>
      </div>
    </section>
  </article>;
}

function TopicBody({ slug }: { slug: string }) {
  switch (slug) {
    case 'team': return <EmployeeCards grouped />;
    case 'suppliers': return <SupplierCards />;
    case 'capability-statement': return <CapabilityStatement />;
    case 'history': return <HistoryTimeline />;
    case 'vision-and-values': {
      const values = sections.visionValues;
      if (!values) return null;
      return <div className="hk-values">
        {values.vision && (
          <section className="hk-values__vision" aria-labelledby="vision-title">
            <h2 id="vision-title" className="eyebrow">Our vision</h2>
            <p>{values.vision}</p>
          </section>
        )}
        {values.items.length > 0 && (
          <section aria-labelledby="values-title">
            <h2 id="values-title">{values.title}</h2>
            <ul className="hk-values__list">{values.items.map(item => (
              <li key={item.title} className={item.photo ? 'hk-values__item hk-values__item--photo' : 'hk-values__item'}>
                {item.photo && <img src={`${item.photo}-240.webp`} srcSet={`${item.photo}-240.webp 240w, ${item.photo}-480.webp 480w, ${item.photo}-640.webp 640w`}
                  sizes="(max-width: 760px) 104px, (max-width: 999px) 200px, 300px" width={240} height={160} alt={item.photoAlt ?? ''} loading="lazy" decoding="async" />}
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </li>
            ))}</ul>
          </section>
        )}
      </div>;
    }
    default: return <>
      {sections.licences.intro && <p className="hk-muted">{sections.licences.intro}</p>}
      <CredentialCards grouped />
    </>;
  }
}

export default async function AboutTopic({ params }: Props) {
  const page = getTopic((await params).topic);
  // The capability statement is a designed document with its own cover, so it skips the standard page top.
  if (page.slug === 'capability-statement') return <>
    <Breadcrumbs parents={[{ name: 'About', href: '/about/' }]} current={{ name: page.label, href: aboutPath(page.slug) }} trail={false} />
    <CapabilityStatement />
  </>;
  return <>
    <PageHero centred eyebrow={site.name} title={page.label} intro={page.description} />
    <section className="section">
      <div className="container">
        <Breadcrumbs parents={[{ name: 'About', href: '/about/' }]} current={{ name: page.label, href: aboutPath(page.slug) }} trail={false} />
        <TopicBody slug={page.slug} />
      </div>
    </section>
  </>;
}
