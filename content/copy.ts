/* Page wording. This is a made-up placeholder business: replace every line.
   Text marked *like this* is shown in the accent colour. {name}, {phone} and {email}
   are replaced with the values in content/site.ts. Links inside service and FAQ text
   use [link text](/path/). Photos are paths under public/. */

export const copy = {
  /** Contact details block (header menu, footer, contact page, every service page). */
  contact: {
    phoneLabel: 'Phone',
    emailLabel: 'Email',
  },

  /** Closing call to action on most pages. */
  cta: {
    title: 'Tell us about your job',
    text: 'Call the team or send an enquiry. Replace this line with what the customer should do next.',
    button: 'Start an enquiry',
  },

  footer: {
    navigationTitle: 'Navigation',
    /** Heading over the links to optional section pages (safety, careers…), shown only when one is enabled. */
    companyTitle: 'Company',
    line: 'Equipment installation, modernisation, maintenance and repairs for homes and businesses in Yourtown.',
  },

  /** Beside the enquiry form. */
  enquiryPanel: {
    safetyTitle: 'Is it urgent?',
    safetyText: 'Call us on {phone}. If anyone is in danger, call 000 first.',
    titleDirect: 'Send an enquiry',
    titleEmail: 'Prepare an email enquiry',
  },

  home: {
    eyebrow: 'Service overview',
    primaryAction: { label: 'Explore services', href: '/services/' } as { label: string; href: string } | null,
    title: 'Your main service and the *customers you help*',
    lede: 'Describe what your business does, who you work with and where you operate. Outline the services customers can book and what they can expect when they get in touch.',
    /** Short facts under the hero buttons (sections.heroFacts): { label, value }. Only true ones. */
    readouts: [{ label: 'Service area', value: 'Your location' }, { label: 'Availability', value: 'Your hours' }, { label: 'Services', value: 'Your service range' }],
    /** Photo beside the hero copy: { src, srcSet?, alt, width, height, caption? } with the file under public/.
        Needs `heroArt` on. The default is a placeholder; replace it with the business's own photo, or set null to show none. */
    heroPhoto: { src: '/featured-image.svg', width: 520, height: 610, alt: 'Featured image placeholder' },
    /** Accessible name of the scrolling sector strip (sections.industries). */
    tickerLabel: 'Who we work for',
    channels: {
      eyebrow: 'What we do',
      title: 'Explore our services',
      urgentTitle: 'Some jobs can’t wait',
      urgentText: 'Call {phone}.',
    },
    /** Home-page about teaser (sections.homeAbout). `photo` is optional: { src, srcSet?, alt, width, height, caption? }. */
    intro: {
      eyebrow: 'About us',
      title: 'A heading about who does the work',
      paragraphs: [
        'A paragraph about the business: how long it has been going, who runs it and what it is known for. Only facts you can stand behind.',
        'A second paragraph about the kind of customers and jobs it takes on.',
      ],
      link: 'More about us',
    },
    clients: {
      eyebrow: 'Our clients',
      title: 'Who we work with',
      intro: 'Sample customer cards. Replace each name and logo with one from your business.',
      label: 'Customer cards',
    },
    directory: {
      eyebrow: 'What we work on',
      title: 'A heading over the numbered list',
      intro: 'A line that introduces the list.',
      label: 'What we work on',
    },
  },

  about: {
    description: 'A sentence for search results about the business and the people behind it.',
    eyebrow: 'About us',
    title: 'A headline about the business, *in a few words*',
    intro: 'One sentence that sums up the business.',
    /** First block on About. `readouts` are short facts ({ label, value }); `photo` is optional. */
    experience: {
      eyebrow: 'Experience',
      title: 'A heading about your experience',
      paragraphs: [
        'A paragraph about the experience behind the business. Only facts you can stand behind.',
        'A second paragraph about how the business works with its customers.',
      ],
      readouts: [] as { label: string; value: string }[],
    },
    sectorsTitle: 'Who we work for',
    servicesTitle: 'What we do',
    team: { eyebrow: 'Our team', title: 'Meet the team', careerTitle: 'Career' },
  },

  services: {
    title: 'Trade services Yourtown',
    description: 'Explore equipment installation, modernisation, scheduled maintenance and fault repairs in Yourtown.',
    eyebrow: 'Services',
    heading: 'Our *equipment services*',
    intro: 'Choose a new installation, plan an upgrade or arrange a visit for equipment already on site.',
    sectorsTitle: 'Who we work for',
  },

  /** Each page in content/service-pages.ts. */
  servicePage: {
    enquireButton: 'Enquire about this service',
    breadcrumb: 'Services',
    guidesTitle: 'Guides',
    guidesLabel: 'Related guides',
    relatedTitle: 'Related services',
    relatedLabel: 'Related services',
    allLink: 'All services',
    /** Shown on manufacturer pages ({brand} is the manufacturer). */
    brandNotice: '{name} is an independent business. It is not affiliated with, authorised by or endorsed by {brand}. Manufacturer names identify the equipment we work on and are trademarks of their owners.',
    /** Menus, cards and headings name manufacturer pages with this word first. */
    brandPrefix: 'Independent',
  },

  contactPage: {
    description: 'Contact Example Trade Services on 0400 000 000 or hello@example.com.',
    eyebrow: 'Contact',
    title: 'Talk to the team',
    intro: 'Call, or send the details of your job online.',
  },

  projects: {
    description: 'Explore completed work and ongoing service projects.',
    eyebrow: 'Our work',
    title: 'Projects',
    intro: 'Browse projects by location to see the work involved, the service provided and the outcome for each site.',
    // Ends the sentence "Call {name} on {phone} and ..." in the help box on each project page.
    helpPrompt: 'Tell us what work you need and where the job is located.',
  },

  guides: {
    title: 'Guides',
    description: 'A sentence for search results about what the guides cover and who they are for.',
    eyebrow: 'Guides',
    heading: 'Practical guides for *our customers*',
    intro: 'A sentence or two that introduces the guides.',
    /** Optional picture above the guide list: { src, alt, width, height, caption? } with the file under public/. */
    cover: null,
    /** Help box at the foot of each guide. */
    helpLabel: 'How we can help',
    helpText: '{name} can help with this. Call {phoneLink} or read more:',
    draftBanner: 'Draft: only visible on this computer. Not published until it has been checked.',
    /** Editorial notes in drafts: a paragraph starting with the marker shows as a highlighted box,
        and a production build refuses to publish a guide that still has one. */
    notes: [
      { marker: 'ADD', label: 'To add' },
      { marker: 'VERIFY', label: 'To verify' },
    ],
  },

  notFound: {
    display: '404',
    title: 'This page doesn’t exist',
    text: 'The page you were looking for could not be found.',
    homeButton: 'Back to the home page',
  },

  /** Header dropdowns: a short line and overview link for each main menu item. */
  menus: {
    services: { blurb: 'New equipment, upgrades and ongoing care.', overview: 'All services' },
    projects: { blurb: 'A short line about the projects.', overview: 'All projects' },
    guides: {
      blurb: 'A short line about the guides.',
      overview: 'All guides',
      // Short menu labels for a few starting-point guides: { slug, label }. Drafts are left out until published.
      links: [
        { slug: 'sample-guide-a-question-customers-ask', label: 'A question customers ask' },
        { slug: 'sample-guide-what-a-job-involves', label: 'What a job involves' },
        { slug: 'sample-guide-when-to-call', label: 'When to call' },
      ] as { slug: string; label: string }[],
    },
    about: { blurb: 'A short line about the business.', overview: 'About us', teamLink: 'Meet the team' },
    contact: { blurb: 'Phone, or send the details and photos online.', overview: 'Send an enquiry', emailLink: 'Email the team' },
  },
};
