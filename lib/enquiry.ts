import { enquiry } from '../content/enquiry';
import { services } from './content';

/** Enquiry form wording from content/copy.ts (equipment list, labels, email greeting). */
export const FORM = enquiry;

/** The equipment choices in the form, e.g. kinds of equipment. The server accepts only these.
    An empty list drops the question from the form and the email. */
export const EQUIPMENT_TYPES = FORM.equipmentTypes;

/* "How did you find us?" is optional. The answer only appears in the email the visitor sends;
   nothing is stored or tracked. Choices marked `detail` show a short follow-up box. */
export const SOURCES: { label: string; detail?: string; hint?: string }[] = FORM.sources;

/** `equipment` holds the choice from the form's equipment list (content/enquiry.ts `equipmentTypes`). */
export interface Fields {
  name: string;
  phone: string;
  email: string;
  location: string;
  equipment: string;
  service: string;
  message: string;
  source: string;
  sourceDetail: string;
}

export const EMPTY: Fields = { name: '', phone: '', email: '', location: '', equipment: EQUIPMENT_TYPES[0] ?? '', service: services[0].enquiry, message: '', source: '', sourceDetail: '' };

/** `page` is the title of the service page the enquiry was sent from, if any; `photos` is the number attached. */
export function compose(f: Fields, page?: string, photos = 0) {
  const detail = [f.equipment, f.location].filter(Boolean).join(', ');
  const subject = `${f.service} enquiry${detail ? `: ${detail}` : ''}`;
  const body = [
    FORM.greeting,
    '',
    f.message.trim(),
    '',
    `Service: ${f.service}`,
    ...(f.equipment ? [`${FORM.equipmentLabel}: ${f.equipment}`] : []),
    `${FORM.locationEmailLabel}: ${f.location || 'Not provided'}`,
    '',
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Email: ${f.email || 'Not provided'}`,
    ...(photos ? ['', `Photos attached: ${photos}`] : []),
    ...(page ? ['', `Sent from: ${page} page`] : []),
    ...(f.source ? ['', `${FORM.foundLabel}: ${f.source}${f.sourceDetail.trim() ? ` (${f.sourceDetail.trim()})` : ''}`] : []),
  ].join('\n');
  return { subject, body };
}
