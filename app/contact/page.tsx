import { contactHref } from '../../lib/demo';
import { pageMetadata } from '../../lib/seo';
import type { Metadata } from 'next';
import { PageHero } from '../../components/blocks';
import { EnquiryPanel } from '../../components/EnquiryPanel';
import { ServiceAreas } from '../../components/Sections';
import { copy } from '../../content/copy';
import { on, sections } from '../../lib/sections';

export const metadata: Metadata = pageMetadata('/contact/', 'Contact', copy.contactPage.description);

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow={copy.contactPage.eyebrow}
        title={copy.contactPage.title}
        intro={copy.contactPage.intro}
      >
        {on('emergency') && <p className="sx-urgent reveal"><strong>{sections.emergency.label}</strong> {sections.emergency.text} <a href={contactHref(sections.emergency.tel)}>Call {sections.emergency.phone}</a></p>}
      </PageHero>
      <section className="section">
        <EnquiryPanel />
      </section>
      <ServiceAreas />
    </>
  );
}
