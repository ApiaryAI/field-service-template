import type { ReactNode } from 'react';
import { company, policyLinks } from '../lib/content';
import { PageHero } from './blocks';
import { PolicyNav } from './PolicyNav';

/* Website policies describe the current form, hosting and email processing; their text is in
   content/policies.tsx. Original business policies (content/business-policies.json) are separate. */

export function PolicyLayout({ eyebrow, title, intro, updated, children }: { eyebrow: string; title: string; intro: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <section className="section">
        <div className="container hk-policy">
          <p className="hk-policy__meta">Last updated {updated}</p>
          <PolicyNav links={policyLinks} />
          <div className="hk-policy__body">{children}</div>
        </div>
      </section>
    </>
  );
}

export function PolicyContacts() {
  return (
    <ul>
      <li>Phone: <a href={company.tel}>{company.phone}</a></li>
      <li>Email: <a href={`mailto:${company.email}`}>{company.email}</a></li>
    </ul>
  );
}
