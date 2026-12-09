/* Business identity. This is a made-up placeholder business: replace every value.
   Everything here is the business's own: name, contacts, address of the website,
   search titles, logo, social image and the area it serves. The engine (app/, components/, lib/)
   reads these values and never names the business itself. */

export const site = {
  /** Canonical origin of the live website: https, no trailing slash. */
  url: 'https://example.com',
  /** Public trading name and the legal entity that operates the business. */
  name: 'Example Trade Services',
  legalName: 'Example Trade Operations Pty Ltd',
  phone: '0400 000 000',
  tel: 'tel:+61400000000',
  /** Enquiries from the website form are delivered here. */
  email: 'hello@example.com',
  /** Public business address, one line per entry. An empty list hides it in the footer. */
  addressLines: ['[Street address]', '[Suburb] [State] [Postcode]'],

  /** Local office hours for the footer. Replace the example week with the business's public hours. */
  officeHours: {
    enabled: true,
    example: true,
    week: {
      Monday: '8:00 am – 5:00 pm',
      Tuesday: '8:00 am – 5:00 pm',
      Wednesday: '8:00 am – 5:00 pm',
      Thursday: '8:00 am – 5:00 pm',
      Friday: '8:00 am – 5:00 pm',
      Saturday: 'Closed',
      Sunday: 'Closed',
    },
  },

  locale: 'en_AU',
  language: 'en-AU',

  /** Home page browser title (used as-is) and the default search description. */
  title: 'Trade services in Yourtown | Example Trade Services',
  description:
    'Example Trade Services is a placeholder business for this website template. Replace this sentence with what the business does, where, and its phone number.',
  /** Site-wide Open Graph fallback, used where a page sets none of its own. */
  openGraph: {
    title: 'Example Trade Services | Trade services in Yourtown',
    description: 'A placeholder business for this website template. Replace this with one line about the business.',
  },
  /** 1200×630 JPEG in public/, shared on social media and in search previews. */
  socialImage: { path: '/social.jpg', alt: 'Example Trade Services' },
  /** Square logo for structured data (public/). */
  schemaLogo: '/icon.png',
  /** Google Search Console HTML-tag token, added to production builds only. Empty to leave out. */
  googleVerification: '',
  themeColor: '#ffffff',

  /** Logo in the header, footer and home hero (public/). */
  logo: null as { src: string; alt: string; width: number; height: number } | null,
  /** Optional second logo for the header and footer on narrow screens, where a wide one-line logo gets too
      small to read: { src, width, height, maxWidth } with maxWidth the widest screen, in pixels, that gets it.
      `null` shows the logo above at every width. */
  logoNarrow: null,
  /** Accessible name of the logo link to the home page. */
  homeLinkLabel: 'Example Trade Services, home',
  /** Font file preloaded on every page; declare it in content/theme.css. Empty to skip. */
  fontPreload: '/libre-franklin.woff2',

  // Enable with the real business profile and its published locality.
  localBusiness: null as { profileUrl: string; locality: string; region: string; country: string } | null,

  area: {
    /** Place name the service page titles end with; menus drop it where the place is already clear. */
    place: 'Yourtown',
    /** Eyebrow above each service page heading. */
    label: 'Yourtown and nearby',
    /** areaServed in each service page's structured data. */
    served: 'Yourtown, Australia',
  },

  /** Footer credit for the template. The LICENSE file requires it in the footer of every page of
   *  a published site, with the address visible and linked. Do not change or remove it without
   *  written permission from the copyright holder. */
  credit: { label: 'Website template by', name: 'danielnajda.com', url: 'https://danielnajda.com/' } as
    { label: string; name: string; url: string } | null,
};
