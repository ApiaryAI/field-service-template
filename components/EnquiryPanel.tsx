import { ContactList } from './blocks';
import { Enquiry } from './Enquiry';
import { copy } from '../content/copy';
import { company } from '../lib/content';
import { fill } from '../lib/text';

/** Contact details beside the enquiry form. Used on the contact page and on every service page. */
/** `formId` lets a button jump straight to the form, which follows the contact card on narrow screens. */
export function EnquiryPanel({ service, page, formId }: { service?: string; page?: { slug: string; title: string }; formId?: string }) {
  const enabled = Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL);
  return (
    <div className="container hk-contact-layout">
      <aside className="hk-contact-card reveal" aria-label="Contact details">
        <ContactList />
        <a className="btn hk-contact-card__call" href={company.tel}>Call {company.phone}</a>
        <p className="hk-safety">
          <strong>{copy.enquiryPanel.safetyTitle}</strong> {fill(copy.enquiryPanel.safetyText)}
        </p>
      </aside>
      <div className="hk-contact-form reveal" id={formId}>
        <h2>{enabled ? copy.enquiryPanel.titleDirect : copy.enquiryPanel.titleEmail}</h2>
        <Enquiry enabled={enabled} service={service} page={page} />
      </div>
    </div>
  );
}
