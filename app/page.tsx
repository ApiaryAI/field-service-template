import Link from 'next/link';
import { RecentProjects } from '../components/RecentProjects';
import { Arrow, Cta } from '../components/blocks';
import { LatestNews, Licences, Team, Testimonials } from '../components/Sections';
import { HeroLogo } from '../components/HeroLogo';
import { ClientsCarousel } from '../components/ClientsCarousel';
import { copy } from '../content/copy';
import { sectors, company, directory, clients } from '../lib/content';
import { aboutPath, getSuppliers, on, sections } from '../lib/sections';
import { pageMetadata, SITE_DESCRIPTION, SITE_TITLE } from '../lib/seo';
import { ServiceCards } from '../components/ServiceCards';
import { serviceGroups } from '../lib/service-menu';
import { visibleService } from '../lib/service-pages';
import { fill, hl, type SectionPhoto } from '../lib/text';

export const metadata = { ...pageMetadata('/', SITE_TITLE, SITE_DESCRIPTION), title: { absolute: SITE_TITLE } };

export default function Home() {
  const t = copy.home;
  const suppliers = getSuppliers();
  const heroPhoto: SectionPhoto | null | undefined = (t as { heroPhoto?: SectionPhoto | null }).heroPhoto;
  const introPhoto: SectionPhoto | null | undefined = (t.intro as { photo?: SectionPhoto | null }).photo;
  return (
    <>
      <section className="hk-hero" aria-labelledby="hk-hero-title">
        <div className="container hk-hero__grid">
          <div className="hk-hero__copy">
            {on('heroLogo') && <HeroLogo />}
            <p className="eyebrow reveal">{t.eyebrow}</p>
            <h1 id="hk-hero-title" className="reveal">{hl(t.title)}</h1>
            <p className="lede reveal">{t.lede}</p>
            <div className="hk-hero__actions reveal">
              {t.primaryAction ? <Link className="btn" href={t.primaryAction.href}>{t.primaryAction.label}</Link> : <a className="btn" href={company.phoneHref}>Call {company.phone}</a>}
              <Link className="btn btn--ghost" href="/contact">{copy.cta.button} <Arrow /></Link>
            </div>
            {on('heroFacts') && (
              <dl className="hk-readouts hk-readouts--hero reveal">
                {t.readouts.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
              </dl>
            )}
          </div>
          {/* The photo from the copy (copy.home.heroPhoto). Without one, nothing is shown here. */}
          {on('heroArt') && heroPhoto && (
            <figure className="hk-hero-photo reveal"><div className="hk-art"><div className="hk-art__stage">
              <img className="hk-art__image" src={heroPhoto.src} srcSet={heroPhoto.srcSet} sizes="(max-width: 999px) 100vw, 560px" alt={heroPhoto.alt} width={heroPhoto.width} height={heroPhoto.height} decoding="async" fetchPriority="high" />
              </div></div>
              {heroPhoto.caption && <figcaption><span className="hk-led" aria-hidden="true" /> {heroPhoto.caption}</figcaption>}
            </figure>
          )}
        </div>
      </section>

      {on('industries') && (
        <section className="hk-ticker" aria-labelledby="hk-ticker-label">
          <div className="container"><h2 id="hk-ticker-label" className="hk-ticker__label">{t.tickerLabel}</h2></div>
          <div className="hk-ticker__viewport">
            <ul className="hk-ticker__track">{sectors.map((b) => <li key={b}>{b}</li>)}</ul>
            <ul className="hk-ticker__track hk-ticker__track--dup" aria-hidden="true">{sectors.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </section>
      )}

      {on('channels') && (
        <section className="section hk-channels">
          <div className="container">
            <p className="eyebrow reveal">{t.channels.eyebrow}</p>
            <h2 className="reveal">{t.channels.title}</h2>
            <div className="hk-range hk-range--home" id="service-range">
              {serviceGroups.filter(group => group.slugs.some(visibleService)).map(group => (
                <section key={group.id} className="hk-range__group" aria-labelledby={group.id}>
                  <header><h3 id={group.id}>{group.title}</h3><p>{group.intro}</p></header>
                  <ServiceCards slugs={group.slugs.filter(visibleService)} />
                </section>
              ))}
            </div>
            {sections.channels.urgentStrip && (
              <a className="hk-aux reveal" href={company.phoneHref}>
                <span className="hk-aux__body">
                  <strong>{t.channels.urgentTitle}</strong>
                  <span>{fill(t.channels.urgentText)}</span>
                </span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </section>
      )}

      {on('homeAbout') && (
        <section className="section hk-intro">
          <div className="container hk-intro__grid">
            <div>
              <p className="eyebrow reveal">{t.intro.eyebrow}</p>
              <h2 className="reveal">{t.intro.title}</h2>
              {t.intro.paragraphs.map((p) => <p key={p} className="reveal">{p}</p>)}
              <Link className="btn btn--ghost btn--small reveal" href="/about">{t.intro.link} <Arrow /></Link>
            </div>
            {introPhoto && (
              <figure className="hk-photo reveal">
                <img src={introPhoto.src} srcSet={introPhoto.srcSet} sizes="(max-width: 899px) 100vw, 620px" alt={introPhoto.alt} width={introPhoto.width} height={introPhoto.height} loading="lazy" />
                {introPhoto.caption && <figcaption><span className="hk-led" aria-hidden="true" /> {introPhoto.caption}</figcaption>}
              </figure>
            )}
          </div>
        </section>
      )}

      {on('clients') && clients.length > 0 && (
        <section className="section section--tint hk-clients-sec" aria-labelledby="hk-clients-title">
          <div className="container">
            <p className="eyebrow reveal">{t.clients.eyebrow}</p>
            <h2 id="hk-clients-title" className="reveal">{t.clients.title}</h2>
            <p className="hk-muted reveal">{t.clients.intro}</p>
            <ClientsCarousel clients={clients} label={t.clients.label} />
          </div>
        </section>
      )}

      {suppliers.length > 0 && <section className="section hk-clients-sec" id="suppliers" aria-labelledby="hk-suppliers-title">
        <div className="container">
          <h2 id="hk-suppliers-title" className="reveal">Our suppliers</h2>
          <p className="hk-muted reveal">{sections.suppliers?.intro}</p>
          <ClientsCarousel label="Supplier cards" clients={suppliers.map(s => ({
            name: s.name, logo: s.logo, href: `${aboutPath('suppliers')}#${s.slug}`,
          }))} />
          <p className="hk-projects__all"><Link href={aboutPath('suppliers')}>View all suppliers <Arrow /></Link></p>
        </div>
      </section>}

      <Team />
      <Licences />

      {on('directory') && (
        <section className="section hk-directory-sec">
          <div className="container hk-directory__grid">
            <div>
              <p className="eyebrow reveal">{t.directory.eyebrow}</p>
              <h2 className="reveal">{t.directory.title}</h2>
              <p className="hk-muted reveal">{t.directory.intro}</p>
            </div>
            <ol className="hk-directory reveal" aria-label={t.directory.label}>
              {directory.map((d) => (
                <li key={d.level}>
                  <span className="hk-directory__lvl" aria-hidden="true">{d.level}</span>
                  <span className="hk-directory__name">{d.title}</span>
                  <span className="hk-directory__text">{d.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {on('projects') && <RecentProjects />}
      <Testimonials />
      <LatestNews />
      <Cta />
    </>
  );
}
