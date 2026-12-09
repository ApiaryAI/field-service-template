import { contactHref } from '../lib/demo';
import { getEmployees, getTeamLayout } from "../lib/employees";
import { LinkedPhotoCard } from "./LinkedPhotoCard";
import { EmployeePortrait } from "./Team";
import Link from "next/link";
import { aboutPath, credentialGroups, credentialPages, credentialsTitle, getSuppliers, sections, on } from "../lib/sections";
import { serviceName } from "../lib/service-menu";
import { servicePagePath, visibleService } from "../lib/service-pages";
import { siteUrl } from "../lib/seo";
import { getNews, newsSrcSet } from "../lib/news";
import { formatDate } from "../lib/guides";
import { Arrow } from "./blocks";

/* Optional section blocks from the service-business starter. Each returns null while its section is
   switched off in content/sections.ts. The industries and projects blocks are built into the home page. */

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function Head({
  label,
  title,
  intro,
  id,
}: {
  label: string;
  title: string;
  intro?: string;
  id: string;
}) {
  return (
    <>
      <p className="eyebrow reveal">{label}</p>
      <h2 className="starter-section-title reveal" id={id}>
        {title}
      </h2>
      {intro && <p className="hk-muted reveal">{intro}</p>}
    </>
  );
}

export function EmergencyBar() {
  if (!on("emergency")) return null;
  const e = sections.emergency;
  return (
    <div className="sx-emergency">
      <div className="container sx-emergency__inner">
        <strong>{e.label}</strong>
        <span>{e.text}</span>
        <a href={contactHref(e.tel)}>Call {e.phone}</a>
      </div>
    </div>
  );
}

export function Testimonials() {
  if (!on("testimonials")) return null;
  const s = sections.testimonials;
  return (
    <section className="section" aria-labelledby="sx-testimonials">
      <div className="container">
        <Head {...s} id="sx-testimonials" />
        <ul className="sx-quotes">
          {s.items.map((t) => (
            <li key={t.quote} className="reveal">
              <blockquote>
                <p>“{t.quote}”</p>
              </blockquote>
              <p className="sx-quotes__by">
                <strong>{t.name}</strong>
                {t.role && <span>{t.role}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LatestNews() {
  const news = getNews().slice(0, sections.news.homeCount);
  if (!news.length) return null;
  return (
    <section className="section" aria-labelledby="sx-news">
      <div className="container">
        <Head label={sections.news.label} title="Latest news" id="sx-news" />
        <NewsList articles={news} heading="h3" />
        <p className="hk-projects__all">
          <Link href="/news/">
            All news <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}

export function NewsList({
  articles,
  heading: Heading = "h2",
}: {
  articles: ReturnType<typeof getNews>;
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="hk-guides">
      {articles.map((a) => (
        <li key={a.slug} className="hk-guide-card reveal">
          <Link href={`/news/${a.slug}/`}>
            {a.image && <img className="hk-guide-card__image" src={a.image} srcSet={newsSrcSet(a.image)} sizes="(max-width: 760px) 90vw, (max-width: 1150px) 45vw, 360px" alt="" width={960} height={640} loading="lazy" decoding="async" />}
            <Heading>{a.title}</Heading>
            <p>{a.summary}</p>
            <span className="hk-guide-card__meta">Posted <time dateTime={a.date}>{formatDate(a.date)}</time> <Arrow /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function EmployeeList({ members, heading, even = false }: { members: ReturnType<typeof getEmployees>; heading?: "h3" | "h4"; even?: boolean }) {
  return <ul className={`hk-projects${!even && members.length === 1 ? " hk-projects--single" : ""}`}>
    {members.map(member => (
      <li key={member.slug} className="reveal">
        {/* The card stays one link to the profile. Phone and email sit under it as their own links,
            because a link cannot hold another link. */}
        <div className="hk-staff">
          <LinkedPhotoCard
            href={`/team/${member.slug}/`}
            image={<EmployeePortrait member={member} card />}
            kind={member.role}
            title={member.name}
            place={member.location && `${sections.team.basedIn ?? 'Based in'} ${member.location}`}
            summary={member.bio}
            action="View profile"
            heading={heading}
          />
          {(member.phone || member.email) && (
            <dl className="hk-staff__contact">
              {member.phone && <div><dt className="visually-hidden">Phone</dt><dd><a href={contactHref(`tel:${member.phone.replace(/[\s().-]/g, "")}`)}>{member.phone}</a></dd></div>}
              {member.email && <div><dt className="visually-hidden">Email</dt><dd><a href={contactHref(`mailto:${member.email}`)}>{member.email}</a></dd></div>}
            </dl>
          )}
        </div>
      </li>
    ))}
  </ul>;
}

/** Staff cards. Home and Careers show everyone in one list. The Our team page passes `grouped` so a larger
    business is split by group and location; a small one still comes out as the same single list. */
export function EmployeeCards({ grouped = false }: { grouped?: boolean }) {
  const places = grouped ? getTeamLayout() : [];
  const headed = places.some(place => place.location || place.groups.some(group => group.name));
  if (!headed) return <EmployeeList members={getEmployees()} />;
  return <>
    {places.flatMap(place => place.location
      ? [(
        <section className="hk-team-area" key={place.location}>
          <h2>{place.location}</h2>
          {place.groups.map(group => (
            <div className="hk-team-area__group" key={group.name ?? ""}>
              {group.name && <h3 className="hk-team-area__label">{group.name}</h3>}
              <EmployeeList members={group.members} heading={group.name ? "h4" : "h3"} even />
            </div>
          ))}
        </section>
      )]
      : place.groups.map(group => (
        <section className="hk-team-area" key={`group-${group.name ?? ""}`}>
          {group.name && <h2>{group.name}</h2>}
          <EmployeeList members={group.members} even />
        </section>
      )))}
  </>;
}

export function Team() {
  if (!on("team") || !sections.team.members.length) return null;
  return (
    <section className="section section--tint" id="team" aria-labelledby="sx-team">
      <div className="container">
        <Head {...sections.team} id="sx-team" />
        <EmployeeCards />
        {sections.team.all && (
          <p className="hk-projects__all">
            <Link href="/about/team/">
              {sections.team.all} <Arrow />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

export function HistoryTimeline() {
  const s = sections.history;
  return (
    <div className="hk-history">
      <h2>{s.title}</h2>
      <ol className="hk-history__list">
        {s.items.map((m) => (
          <li key={m.year + m.title} className="hk-history__item reveal">
            <p className="hk-history__year">{m.year}</p>
            <div className="hk-history__body">
              <h3>{m.title}</h3>
              {m.text && <p>{m.text}</p>}
              {m.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {m.points?.length ? <ul className="hk-history__points">{m.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
              {m.link && <p className="hk-history__action"><Link className="btn btn--small" href={m.link.href}>{m.link.label} <Arrow /></Link></p>}
              {m.photos?.length ? (
                <div className={`hk-history__photos${m.photos.length === 1 ? " hk-history__photos--single" : ""}`}>
                  {m.photos.map((photo) => (
                    <figure key={photo.src}>
                      <img src={`${photo.src}-480.webp`} srcSet={`${photo.src}-480.webp 480w, ${photo.src}-960.webp 960w`}
                        sizes="(max-width: 760px) calc(100vw - 72px), 440px" width={480} height={320} alt={photo.alt} loading="lazy" decoding="async" />
                      {photo.caption && <figcaption>{photo.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Awards() {
  if (!on("awards")) return null;
  const s = sections.awards;
  return (
    <section
      className="section section--tint"
      id="awards"
      aria-labelledby="sx-awards"
    >
      <div className="container">
        <Head {...s} id="sx-awards" />
        <ul className="starter-grid">
          {s.items.map((a) => (
            <li key={a.year + a.title} className="reveal">
              <p className="eyebrow">{a.year}</p>
              <h3>{a.title}</h3>
              {a.detail && <p>{a.detail}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Downloads() {
  if (!on("downloads")) return null;
  const s = sections.downloads;
  return (
    <section className="section" id="documents" aria-labelledby="sx-downloads">
      <div className="container">
        <Head {...s} id="sx-downloads" />
        <ul className="sx-docs">
          {s.items.map((d) => (
            <li key={d.file} className="reveal">
              <a href={d.file} download>
                <strong>{d.title}</strong>
                {d.description && <span>{d.description}</span>}
                <span className="sx-docs__meta">{d.size ?? "Download"} ↓</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceAreas() {
  if (!on("serviceAreas")) return null;
  const s = sections.serviceAreas;
  return (
    <section className="section" id="areas" aria-labelledby="sx-areas">
      <div className="container">
        <Head {...s} id="sx-areas" />
        <ul className="sx-chips">
          {s.areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type CredentialCard = { key: string; kind: string; name: string; logo?: string; href?: string; lines: string[]; link?: { href: string; label: string } };

/** Every credential as one card shape, keyed by the group it belongs to. */
function credentialCards(): Record<string, CredentialCard[]> {
  const s = sections.licences;
  const abn = s.abn?.trim();
  const abnDigits = abn?.replace(/\s/g, "") ?? "";
  const fact = (label: string, value?: string) => (value ? [`${label}: ${value}`] : []);
  return {
    licences: [
      ...s.items.map(l => ({
        key: ["licence", l.label, l.holder, l.number].join("|"), kind: "Licence", name: l.label, logo: l.logo,
        lines: [...(l.issuer ? [l.issuer] : []), ...fact("Number", l.number), ...fact("Held by", l.holder), ...fact("Covers", l.scope), ...fact("Expires", l.expiry)],
        link: l.href ? { href: l.href, label: "Check this licence" } : undefined,
      })),
      ...(abn ? [{
        key: "abn", kind: "Registration", name: "Australian Business Number", lines: [abn],
        link: /^\d{11}$/.test(abnDigits) ? { href: `https://abr.business.gov.au/ABN/View?abn=${abnDigits}`, label: "Check on ABN Lookup" } : undefined,
      }] : []),
    ],
    memberships: (s.memberships ?? []).map(m => ({
      key: ["membership", m.organisation, m.holder].join("|"), kind: m.type, name: m.organisation, logo: m.logo, href: m.href,
      lines: fact("Member", m.holder),
    })),
    insurance: (s.insurance ?? []).map(policy => ({
      key: ["insurance", policy.cover, policy.insured, policy.insurer].join("|"), kind: "Insurance", name: policy.cover,
      lines: [...fact("Insured", policy.insured), ...fact("Insurer", policy.insurer), ...fact("Cover limit", policy.limit), ...fact("Expires", policy.expiry)],
      link: policy.certificateUrl ? { href: policy.certificateUrl, label: "View certificate of currency" } : undefined,
    })),
  };
}

function CredentialList({ cards, heading = "h3" }: { cards: CredentialCard[]; heading?: "h3" | "h4" }) {
  const Title = heading;
  return <ul className="sx-accred">
    {cards.map(card => (
      <li key={card.key} className="reveal">
        {card.logo
          ? <img src={card.logo} alt="" width={64} height={64} loading="lazy" />
          : <span className="sx-accred__seal" aria-hidden="true">{initials(card.name)}</span>}
        <div>
          <p className="sx-accred__kind">{card.kind}</p>
          <Title>{card.href ? <a href={card.href}>{card.name}</a> : card.name}</Title>
          {card.lines.map(line => <p key={line}>{line}</p>)}
          {card.link && <p><a className="sx-accred__link" href={card.link.href} aria-label={`${card.link.label}: ${card.name}`}>{card.link.label}</a></p>}
        </div>
      </li>
    ))}
  </ul>;
}

/** `grouped` is the About page: one headed group each for licences, memberships and insurance.
    Without it (Home) every card sits in one list. */
export function CredentialCards({ grouped = false }: { grouped?: boolean }) {
  const cards = credentialCards();
  const groups = credentialGroups();
  if (!grouped) return <CredentialList cards={groups.flatMap(g => cards[g.id])} />;
  return <>
    {groups.map(g => (
      <section className="hk-cred" id={g.id} key={g.id} aria-labelledby={`cred-${g.id}`}>
        <h2 id={`cred-${g.id}`}>{g.title}</h2>
        <CredentialList cards={cards[g.id]} />
      </section>
    ))}
  </>;
}

export function SupplierCards() {
  const suppliers = getSuppliers();
  const organisations = suppliers.filter(s => !s.example && s.website).map(s => ({
    '@type': 'Organization', name: s.name, url: s.website,
  }));
  return <>
    {organisations.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:
      JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage',
        url: siteUrl(aboutPath('suppliers')), mentions: organisations }).replace(/</g, '\\u003c')
    }} />}
    <h2 className="starter-section-title">{sections.suppliers?.title}</h2>
    <ul className="sx-accred">{suppliers.map(s => {
      const services = s.services.filter(visibleService);
      return <li id={s.slug} key={s.slug} className={s.logo ? 'hk-supplier' : undefined}>
        {s.logo
          ? <span className={s.logo.dark ? 'hk-supplier__logo hk-supplier__logo--dark' : 'hk-supplier__logo'}>
              <img src={s.logo.src} width={s.logo.width} height={s.logo.height} alt={`${s.name} logo`} loading="lazy" decoding="async" />
            </span>
          : <span className="sx-accred__seal" aria-hidden="true">{initials(s.name)}</span>}
        <div>
          {s.example && <p className="eyebrow">Fictional example</p>}
          <h3>{s.website ? <a href={s.website}>{s.name}</a> : s.name}</h3>
          <p>{s.supplies}</p>
          {(s.listing || services.length > 0) && <p className="hk-supplier__links">
            {services.map(slug => <Link key={slug} className="btn btn--ghost btn--small" href={servicePagePath(slug)}>{serviceName(slug)} <Arrow /></Link>)}
            {s.listing && <a className="btn btn--ghost btn--small" href={s.listing.href}>{s.listing.label} <Arrow /></a>}
          </p>}
        </div>
      </li>;
    })}</ul>
  </>;
}

export function Licences() {
  const title = credentialsTitle();
  if (!title) return null;
  return (
    <section className="section section--tint" id="licences" aria-labelledby="sx-licences">
      <div className="container">
        <Head label="Credentials" title={title} intro={sections.licences.intro} id="sx-licences" />
        <CredentialCards />
        {credentialPages().map(p => (
          <p key={p.slug} className="hk-projects__all">
            <Link href={aboutPath(p.slug)}>See {p.label.toLowerCase()} <Arrow /></Link>
          </p>
        ))}
      </div>
    </section>
  );
}
