import { pageMetadata } from '../../lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow, Cta, PageHero } from '../../components/blocks';
import { Awards, Downloads, ServiceAreas } from '../../components/Sections';
import { TeamProfile } from '../../components/Team';
import { copy } from '../../content/copy';
import { sectors, services, teamProfile } from '../../lib/content';
import { aboutPages, aboutPath, credentialPages, on, sections } from '../../lib/sections';
import { mainServicePage, servicePagePath } from '../../lib/service-pages';
import { hl, type SectionPhoto } from '../../lib/text';

export const metadata: Metadata = pageMetadata('/about/', 'About', copy.about.description);

export default function About() {
  const t = copy.about;
  const x = t.experience;
  const pages = aboutPages();
  const firstCredential = credentialPages()[0]?.slug;
  // A business may have no short facts or no sector list; those parts are then left out.
  const photo: SectionPhoto | null | undefined = (x as { photo?: SectionPhoto | null }).photo;
  const readouts: readonly { label: string; value: string }[] = x.readouts;
  return (
    <>
      <PageHero centred eyebrow={t.eyebrow} title={hl(t.title)} intro={t.intro} />

      <section className="section">
        <div className="container hk-intro__grid">
          <div>
            <p className="eyebrow reveal">{x.eyebrow}</p>
            <h2 className="reveal">{x.title}</h2>
            {x.paragraphs.map((p) => <p key={p} className="reveal">{p}</p>)}
            {readouts.length > 0 && (
              <dl className="hk-readouts reveal">
                {readouts.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
              </dl>
            )}
          </div>
          {photo && (
            <figure className="hk-photo reveal">
              <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 899px) 100vw, 620px" alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
              {photo.caption && <figcaption><span className="hk-led" aria-hidden="true" /> {photo.caption}</figcaption>}
            </figure>
          )}
        </div>
      </section>

      <section className="section section--tint">
        <div className="container hk-about__split">
          {sectors.length > 0 && (
            <div>
              <h2 className="reveal">{t.sectorsTitle}</h2>
              <ul className="hk-tags reveal">{sectors.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          )}
          <div>
            <h2 className="reveal">{t.servicesTitle}</h2>
            <ul className="hk-about__svc reveal">
              {services.map((s) => (
                <li key={s.id}><Link href={servicePagePath(mainServicePage(s.id).slug)}>{s.title}<Arrow /></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {on('teamProfile') && teamProfile && (
        <section id={on('team') && sections.team.members.length ? 'featured-profile' : 'team'} className="section hk-team" aria-labelledby="hk-team-title">
          <div className="container">
            <p className="eyebrow reveal">{t.team.eyebrow}</p>
            <h2 id="hk-team-title" className="reveal">{t.team.title}</h2>
            <TeamProfile />
          </div>
        </section>
      )}

      {pages.length > 0 && <section className="section" aria-labelledby="about-directory">
        <div className="container hk-article__narrow">
          <h2 id="about-directory">Company information</h2>
          <ul className="hk-about__svc">{pages.map(p => (
            <li key={p.slug} id={p.slug === firstCredential ? 'licences' : p.slug}>
              <Link href={aboutPath(p.slug)}>{p.label}<Arrow /></Link>
            </li>
          ))}</ul>
        </div>
      </section>}
      <Awards />
      <ServiceAreas />
      <Downloads />
      <Cta />
    </>
  );
}
