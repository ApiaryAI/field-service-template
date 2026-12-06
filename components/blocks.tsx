import Link from 'next/link';
import type { ReactNode } from 'react';
import { copy } from '../content/copy';
import { site } from '../content/site';
import { company, policyLinks } from '../lib/content';
import type { Menu } from '../lib/menus';
import { licenceLine, on, sections } from '../lib/sections';
import { Brand } from './Brand';

export const Arrow = () => <span className="btn-arrow" aria-hidden="true">→</span>;

/** `centred` puts the heading, intro and buttons in the middle of the page on desktop. */
export function PageHero({ eyebrow, title, intro, children, centred = false }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode; centred?: boolean }) {
  return (
    <header className={`hk-phero${centred ? ' hk-phero--centred' : ''}`}>
      <div className="container hk-phero__inner">
        <div>
          <p className="eyebrow reveal">{eyebrow}</p>
          <h1 className="reveal">{title}</h1>
          {intro && <p className="lede reveal">{intro}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}

export function ContactList({ compact = false }: { compact?: boolean }) {
  return (
    <dl className={`hk-contact${compact ? ' hk-contact--compact' : ''}`}>
      <div><dt>{copy.contact.phoneLabel}</dt><dd><a href={company.tel}>{company.phone}</a></dd></div>
      <div><dt>{copy.contact.emailLabel}</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
      {on('emergency') && <div className="hk-contact__urgent"><dt>{sections.emergency.label}</dt><dd><a href={sections.emergency.tel}>{sections.emergency.phone}</a></dd></div>}
    </dl>
  );
}

export function Cta({ title = copy.cta.title, text }: { title?: string; text?: string }) {
  return (
    <section className="hk-cta">
      <div className="container hk-cta__inner">
        <div>
          <h2 className="reveal">{title}</h2>
          <p className="reveal">{text ?? copy.cta.text}</p>
        </div>
        <div className="hk-cta__actions reveal">
          <a className="btn" href={company.tel}>Call {company.phone}</a>
          <Link className="btn btn--ghost" href="/contact">{copy.cta.button} <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

export function Footer({ menus }: { menus: Menu[] }) {
  const companyLinks = menus.find(menu => menu.href === '/about')?.items ?? [];
  const legalName = site.legalName.trim();
  const abn = on('licences') ? sections.licences.abn?.trim() : '';
  const licenceNumbers = licenceLine();
  const socials = sections.socials;
  const socialItems = socials.items.length ? socials.items : (socials.exampleIcons ?? []).map(name => ({ name, href: '' }));
  return (
    <footer className="hk-footer">
      <div className="container hk-footer__grid">
        <div className="hk-footer__identity" id="footer-business">
          <Brand size="lg" showName />
          <p className="hk-footer__line">{copy.footer.line}</p>
          {(legalName || abn) && <dl className="hk-contact hk-contact--compact hk-footer__operator">
            {legalName && <div><dt>Operated by</dt><dd>{legalName}</dd></div>}
            {abn && <div><dt title="Australian Business Number">ABN</dt><dd>{abn}</dd></div>}
          </dl>}
        </div>
        <nav aria-label="Footer">
          <h2 className="hk-footer__head hk-footer__navigation-title">{copy.footer.navigationTitle}</h2>
          <ul className="hk-footer__links">
            {[{ href: '/', label: 'Home' }, ...menus].map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}
          </ul>
        </nav>
        {companyLinks.length > 0 && (
          <nav aria-labelledby="footer-company">
            <h2 className="hk-footer__head" id="footer-company">{copy.footer.companyTitle}</h2>
            <ul className="hk-footer__links">
              {companyLinks.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}
            </ul>
          </nav>
        )}
        <div className="hk-footer__contact">
          <ContactList compact />
          {site.addressLines.length > 0 && <section aria-labelledby="footer-address">
            <h2 className="hk-footer__head" id="footer-address">Address</h2>
            <address>{site.addressLines.map((line, index) => <div key={index}>{line}</div>)}</address>
          </section>}
          {site.officeHours.enabled && <section aria-labelledby="footer-hours">
            <h2 className="hk-footer__head" id="footer-hours">{site.officeHours.example ? 'Example office hours' : 'Office hours'}</h2>
            <dl className="hk-footer__hours">
              {Object.entries(site.officeHours.week).map(([day, hours]) => (
                <div key={day}><dt>{day}</dt><dd>{hours}</dd></div>
              ))}
            </dl>
          </section>}
        </div>
      </div>
      {socials.enabled && socialItems.length > 0 && (
        <div className="container hk-footer__socials">
          <h2 className="hk-footer__head" id="footer-socials">{socials.label}{!socials.items.length && ' · Example profiles'}</h2>
          <ul aria-labelledby="footer-socials">
            {socialItems.map(({ name, href }) => {
              const label = <>
                <img src={`/socials/${name.toLowerCase()}.svg`} alt="" width={22} height={22} />
                {name}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>
              </>;
              return (
                <li key={name}>
                  {href ? (
                    <a className="hk-footer__social" href={href} target="_blank" rel="noopener noreferrer">
                      {label}<span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ) : <span className="hk-footer__social">{label}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <div className="container hk-footer__base">
        <span>© {company.name}{licenceNumbers && <> · {licenceNumbers}</>}{site.credit && <> · <span className="hk-footer__credit">{site.credit.label} <a href={site.credit.url}>{site.credit.name}</a></span></>}</span>
        <nav aria-label="Legal">
          <ul className="hk-footer__legal">
            {policyLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
