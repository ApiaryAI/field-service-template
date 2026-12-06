import type { ServicePage } from '../lib/service-pages';

/** Sample services. Each slug is the permanent address of its detail page. */
export const servicePages: ServicePage[] = [
  {
    slug: 'installation-yourtown',
    title: 'New installations Yourtown',
    description: 'Plan a new equipment installation in Yourtown, from site requirements through to handover.',
    intro: 'Tell us what you need the new equipment to do, where it will go and when the site will be ready.',
    serviceId: 'installation',
    sections: [
      { title: 'Planning the installation', text: 'Start with the space, access and intended use. Drawings or site photos help the team identify what to check before preparing a scope.' },
      { title: 'Handover and aftercare', text: 'Agree on access, testing and handover arrangements when planning the work. You can also arrange [servicing and maintenance](/services/maintenance-yourtown/) for the equipment once it is in use.' },
    ],
    checklist: ['Site location and intended use', 'Available plans or equipment specifications', 'Target dates and access arrangements'],
    questions: [
      { question: 'Can I enquire while the site is still being designed?', answer: 'Yes. Share the plans you have and flag any dimensions or dates that are still to be confirmed.' },
      { question: 'What if I already have equipment on site?', answer: 'Tell us whether you need an additional installation, a replacement or an upgrade to the existing system.' },
    ],
  },
  {
    slug: 'modernisation-yourtown',
    title: 'Equipment modernisation Yourtown',
    description: 'Explore upgrade options for existing equipment in Yourtown, including ageing controls, component availability and planned downtime.',
    intro: 'If the equipment still serves the site but its controls or components are ageing, an upgrade assessment can help you decide what to keep and what to replace.',
    serviceId: 'modernisation',
    sections: [
      { title: 'Decide what needs to change', text: 'Tell us what is driving the upgrade. Parts may be hard to source, faults may be recurring or the building may now serve more people. Service records help establish which parts of the system need attention.' },
      { title: 'Plan the work around the site', text: 'Identify when the equipment can be taken out of use and who relies on it. Those details help shape the proposed scope and whether the upgrade can be staged.' },
    ],
    checklist: ['Equipment type and model, if known', 'Recent faults, part availability or changes in use', 'Available shutdown windows'],
    questions: [
      { question: 'Does modernisation mean replacing everything?', answer: 'The assessment identifies which parts are suitable to retain and where replacement would address the issue.' },
      { question: 'What if the equipment has stopped working today?', answer: 'Start with a repair enquiry so the team can assess the immediate fault. Longer-term upgrades can be considered separately.' },
    ],
  },
  {
    slug: 'maintenance-yourtown',
    title: 'Servicing and maintenance Yourtown',
    description: 'Book a one-off equipment service or plan regular maintenance visits in Yourtown.',
    intro: 'Arrange a visit to check equipment condition, record what needs attention and plan follow-up work.',
    serviceId: 'maintenance',
    options: {
      heading: 'Choose the type of visit',
      items: [
        { title: 'One-off service', text: 'Arrange a condition check for a specific item of equipment.' },
        { title: 'Scheduled maintenance', text: 'Plan repeat visits around how often the equipment is used and when the site is accessible.' },
      ],
    },
    sections: [
      { title: 'What happens after a service?', text: 'The technician explains what was checked and identifies anything that needs follow-up. A specific fault can be raised through [fault diagnosis and repairs](/services/repairs-yourtown/).' },
    ],
    checklist: ['Equipment type and location', 'Last service date or service records, if available', 'Site contact and preferred visiting times'],
    questions: [
      { question: 'Do I need a maintenance schedule to book?', answer: 'No. You can ask for a one-off service and discuss future visits after the equipment is assessed.' },
    ],
  },
  {
    slug: 'repairs-yourtown',
    title: 'Fault diagnosis and repairs Yourtown',
    description: 'Request an equipment fault assessment in Yourtown and discuss repair options and any parts or follow-up work required.',
    intro: 'Describe what stopped working, when the problem started and how it is affecting the site.',
    serviceId: 'repairs',
    sections: [
      { title: 'From a reported fault to a repair', text: 'A technician checks the reported symptoms and explains the findings. If parts or a return visit are needed, the team can discuss the scope and timing with the site contact.' },
    ],
    checklist: ['What the equipment is doing', 'When the issue first appeared', 'Any displayed error message and the site contact'],
    questions: [
      { question: 'Can I report a fault that comes and goes?', answer: 'Yes. Include when it happens, what you noticed and any message that appeared at the time.' },
      { question: 'Will a repair need a second visit?', answer: 'That depends on the fault, site access and whether replacement parts need to be ordered.' },
    ],
  },
];

/** The main detail page for each enquiry service in content/business.ts. */
export const mainServicePages: Record<string, string> = {
  installation: 'installation-yourtown',
  modernisation: 'modernisation-yourtown',
  maintenance: 'maintenance-yourtown',
  repairs: 'repairs-yourtown',
};
