# Field service website template

A standalone Next.js website for a service business. It opens with neutral content, four editable services across three groups, a sample project, three published sample guides and an enquiry form. The homepage and Services page use the same service catalogue. Each service has a detail page with its own enquiry flow.

## Start here

This is a complete website for a business that sells a service and wants enquiries: a plumber, a sign shop, a law firm, a clinic. It is filled with a made-up business so you can see every part working. You make a copy, then replace the sample business with your own facts, photos and words.

See the [live demo](https://field-service-website-template.vercel.app/). It uses a fictional business; the sample enquiry stays on the page and no phone or email links connect you to anyone. The demo deployment sets `NEXT_PUBLIC_TEMPLATE_DEMO=1`. Leave this unset on a real business site.

1. On GitHub, choose **Use this template**, then **Create a new repository**. That makes a copy in your own account.
2. Open your copy on your computer with an AI coding assistant, such as Claude Code or Codex.
3. Tell it to read `AGENTS.md` and `docs/BUILD-ORDER.md` first, then work through the steps with you.

`docs/BUILD-ORDER.md` lists the accounts and programs you need and the order to do the work in. The template is provided as is, without support.

## Licence and footer credit

You may use this template free of charge, including for a business website and for a site you build for a client. The condition is in the `LICENSE` file: every published site must keep the footer credit **Website template by danielnajda.com** on every page, as visible text that links to https://danielnajda.com/. It is the `credit` setting in `content/site.ts`. Removing it needs written permission.

## Run it locally

Use Node.js 22 and npm. From the extracted folder run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. You can browse the site, follow its links and try the email-app enquiry flow without setting up an account. The sample phone number, email, domain and business details are placeholders.

## Make a copy for a business

Keep this repository as the clean starter. For each business, create a new repository from it (on GitHub, **Use this template**, then **Create a new repository**) and edit these files in that copy.

The homepage includes nine sample customer cards in the rotating carousel. Replace their names and logo paths in `content/business.ts`, put the assets in `public/clients/`, and edit the section introduction in `content/copy.ts`. Visitors using reduced motion see the same cards in a grid.

**Licences, memberships and insurance** appear as cards on Home and together on one About page, `/about/licences/`, in three headed groups: Licences and registrations, Memberships and accreditations, and Insurance. A group with nothing in it is left out, and the page's menu name follows what is on it (for example "Licences and insurance"). The old `/about/memberships/` and `/about/insurance/` addresses redirect to their group on that page. A licence takes an optional `issuer` (who granted it, naming the state), `number`, `holder`, `scope` (the class or the work it covers), `expiry`, and `href` (the public register page, shown as "Check this licence"). The ABN shows as its own card, with a link to ABN Lookup once a real 11-digit number is entered. In `content/sections.ts`, edit `licences.items` for trade licences and `licences.memberships` for associations, unions and other organisations. Each membership names its holder and relationship. For example, a plumbing business might have a Master Plumbers business membership, while a plumber might choose to list their own PPTEU membership. Publish an individual's affiliation only with their permission. Each licence or membership card accepts an optional logo and public listing link. Replace the sample entries and intro, or switch the section off for that business.

**Employee profiles.** Edit `content/employees.json` to add or remove people. Give each a unique permanent slug, name, role, photo, short bio, dated work history and their own words for `enjoys`. Write the bio from an actual job: ask the employee what they do, when a customer deals with them and what they hand over. Confirm the wording with them, especially for specialist or licensed work. Photos go in `public/team/`. The two sample people, histories and quotations are fictional. Once you replace them, update the section intro and remove the sample profile note in `content/sections.ts`. Team cards on Home and the Our team page link directly to each person's profile. Optional fields can be left out, and `team.enabled` switches off the directory and its pages.

**Team groups and locations.** Give a person a `group` (such as Leadership, Technicians or Office) and, for a business with more than one base, a `location` (such as a state or depot). The Our team page then shows a heading for each. Headings only appear when they separate people: one group in use means no group headings, and one location means no location headings, so a small business keeps a single list. People with no `location` (usually the owners) are shown first, followed by each location with its groups underneath. Set the order of the headings with `team.groups` and `team.locations` in `content/sections.ts`. Group names are free text, so use the words the trade uses for its own people. In plumbing, the people who install are plumbers and the people who service and maintain equipment are technicians, so that firm would have a Plumbers group and a Technicians group, not one catch-all. Home and Careers always show one list.

**Capability statement.** Edit `capabilityStatement` in `content/sections.ts`. The page is a one-page fact sheet for builders, facility managers and procurement teams, and it fills itself from the rest of the site: a facts strip (trading name, legal entity, ABN, year established, team size, service area), the services, the customer sectors, a table of licences and insurance, memberships, the most recent projects and one named contact. Enter only `summary`, `established`, `teamSize` and `contact` here; leave any of the last three out to hide it. A "Print or save as PDF" button prints the statement alone, without the menu or footer. The page is laid out as a document: a dark cover with the title, summary and a strip of photos (`photos`, four or five, each a path without size or extension served as `-480.webp` and `-640.webp`), then numbered full-width sheets. `edition` sets the year printed on the cover. To offer a download, put the approved PDF in `public/documents/` and set `capabilityStatement.pdf` to its public path. Switch the section off to remove the page and its links.

**Insurance cards** use `licences.insurance` in `content/sections.ts`. Add one entry for each cover you want to show, with the policy's cover type (`cover`) and named insured (`insured`). Optional fields are `insurer`, `limit`, `expiry` and `certificateUrl`. For a local certificate, place the public copy in `public/documents/` and link to `/documents/your-file.pdf`. Replace the three sample policies with the business’s actual cover. An empty list hides the insurance cards.


**Link staff to services.** In each employee’s `serviceDuties`, use the service page slug and a sentence describing what that person does. Add `specialism` when the employee confirms that area of expertise. The same entry links the employee and service pages in both directions. Profile markup names the employer and references those services. The fictional profiles use `example: true`, which keeps them out of the sitemap and requests no indexing. Remove the flag when replacing a sample with a real, approved profile.

**Employee contact details.** Add a public work `phone` (including the country code) or `email` to an employee in `content/employees.json`. The profile uses these values for its call and email links and its Person structured data, and the same phone and email show in a strip at the bottom of that person's team card. Either field can be omitted. Replace the fictional technician’s example contact details when customising the template.

**Footer social links.** The starter shows six example platforms above the legal links, each with its logo and name. Set `socials.items` in `content/sections.ts` to the business’s profiles, for example `{ name: 'LinkedIn', href: 'https://www.linkedin.com/company/your-company/' }`. Real profile links replace the examples and populate the organisation’s `sameAs` list. Set `socials.enabled` to false to hide the row.

**Footer address and office hours.** In `content/site.ts`, replace `addressLines` with the business’s public street address, suburb, state and postcode. Use an empty list to hide the address. Set `officeHours.week` to the public schedule for Monday through Sunday. Each day can show hours, “Closed” or “By appointment”. Set `officeHours.example` to false once the schedule is confirmed, or `officeHours.enabled` to false to hide it.

| What to change | Where |
| --- | --- |
| Footer trading name, legal operator and short business description | `name` and `legalName` in `content/site.ts`, and `footer.line` in `content/copy.ts`. Use an empty `legalName` to omit the operator line. |
| Business name, phone, email, domain, service area, logo, social preview and optional local business profile | `content/site.ts` |
| Homepage, calls to action, navigation wording, contact page and other fixed-page copy | `content/copy.ts` |
| Services offered, enquiry choices, sectors, team profile and approved client logos | `content/business.ts` |
| Service detail pages, FAQs, checklists and URL slugs | `content/service-pages.ts` |
| Service groups, order, card summaries, photo filenames, widths and related services | `content/service-menu.ts` |
| Project stories, photos, optional publication dates and enquiry copy | `content/projects.json` and `public/projects/` |
| Guides and optional news | `content/guides/` and `content/news/` |
| Guide photos | Store 3:2 WebPs in `public/guides/` with `-360.webp`, `-720.webp` and `-1440.webp` suffixes. In each guide, set `image` to the largest file’s public path and supply `image_alt` and `image_caption`. The sample photos are AI-generated. |
| Which sections appear, including clients, team, projects, guides, gallery and service photos | `content/sections.ts` |
| Enquiry form copy, equipment types and referral sources | `content/enquiry.ts` |
| Website policies and optional business policies | `content/policies.tsx` and `content/business-policies.json` |
| Typography and theme tokens | `content/theme.css` |

**Add another service.** Copy an entry in `content/business.ts` if it is a new service type. Add a page in `content/service-pages.ts`, using an existing or new service ID, and update the `mainServicePages` map for a new type. Add its slug to a group in `content/service-menu.ts`, add its summary, related services and image details, then place the two WebPs in `public/services/`. The sample catalogue has three groups: Installation, Modernisation, and Service, maintenance and repairs. The last group has separate pages for servicing and maintenance, and for fault diagnosis and repairs. Add groups to that same list when a client needs them. Both catalogues and the header menu update from this data.

**Replace photos.** The default card shows a 3:2 crop. Provide two WebPs named `<photo>-<width>.webp`; set `widths` to their two actual widths, smaller first. Use 600 and 1200 when the source is large enough. The bundled images are unbranded crops of generated equipment and building scenes. Replace them with the client's photos before launch. The red divider, full-card link, button treatment and desktop, tablet and mobile layouts are implemented in the shared stylesheet and components.

**Replace the hero and logo.** Set `site.logo` to the logo's path, accessible name and dimensions. The default displays a Home link and an empty logo slot. Set `copy.home.heroPhoto` to the hero photo's path, description and dimensions. The default is a "Featured image" placeholder. Set the hero photo to null, or `heroArt.enabled` to false, to show no picture. The default hero button opens Services. Set `copy.home.primaryAction` to null to make it a phone button.

## Enquiries and analytics

The default enquiry flow prepares an email for the visitor's own mail app. To enable server delivery, set the actual recipient in `content/site.ts`, then supply `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` for the business's verified sender. Use the names in `.env.example`. Verify delivery to the correct business before launch.

Analytics are optional. On a production deployment, Vercel Analytics and Speed Insights have separate switches in `.env.example`. Other providers use their own public IDs. Update the policy text to describe the services you enable.

**Local project pages.** Replace the sample walkthrough in `content/projects.json` with one entry per real job. Use the public suburb or locality for `location`, the relevant service for `serviceSlug`, and describe the issue, work and outcome. Include photos the business can publish. Jobs in the same locality appear together on the Projects page. Keep each job at one stable URL. To name the customer on an individual project, add `customer` with its public `name` and optional official `website` to that job in `content/projects.json`. Leave out `customer` for an anonymous job. This attribution appears only in the project story.

**Company history, vision and values.** Edit `history` and `visionValues` in `content/sections.ts`. Replace the fictional milestones with dated events from the business, and state the company's values the way the business would in a capability statement (the name of the value, then one or two sentences). Each section has its own About page and can be switched off independently. A value can carry a small photo: set `photo` to the path without size or extension (`/values/name`, served as `name-240.webp`, `name-480.webp` and `name-640.webp`) and `photoAlt` to a sentence saying what it shows. The six photos that ship with the template are AI-made examples; replace them with real photos of the business's own people.

**What a history year can hold.** Each entry in `history.items` needs only `year` and `title`. Add `text` for an opening line, `paragraphs` for a longer story, `points` for dot points, `photos` for one or more pictures (`src` is the path without size or extension, `/history/name`, served as `name-480.webp` and `name-960.webp`; each needs an `alt` sentence and can take a `caption`), and `link` to point at a project or a person on the site. A year with one photo shows it at up to 520 wide; two or more sit side by side. The four history photos that ship with the template are AI-made examples.

**Company news.** Replace the three sample articles in `content/news/` with the business’s updates. Each Markdown file supplies a title, date and summary plus the article body. The filename supplies the address. The newest articles appear first on the homepage and at `/news/`. Set `news.homeCount` to change the number on Home, or `news.enabled` to false to hide News throughout the site.

**Suppliers.** In `content/sections.ts`, replace the fictional entries in `suppliers.items` with businesses you buy from. Give each a unique lowercase slug, its public name, a description of what it supplies and the relevant service slugs. Set `website` to the supplier’s official URL. If the supplier publicly lists your business, add `listing: { label, href }` pointing directly to that listing. Use the relationship wording the listing supports. Remove `example: true` when the entry describes a real supplier. The homepage supplier wheel uses the same entries. Each card links to its directory entry. Add an optional `logo` with `src`, `width`, `height` and optionally `dark` for a dark logo plate. A supplier with a logo shows it across the top of its directory card; one without shows its initials. Use the supplier's own colour logo from its own website. The service links on each card are full-width buttons. Switching off the section or clearing its items hides both the directory and its wheel.

## Verify your copy

```sh
npm run check
```

This runs type checks, enquiry and tracking tests, a production build, project checks and SEO checks. Python 3 is used for the SEO check. Update `content/checks/seo.json` with the business facts and routes, and `content/checks/projects.cjs` with the representative project being tested. Replace the sample project, guides, site icon and share image, or disable the sections that will be empty. Review the published pages, keyboard navigation, mobile menu and contact links before connecting the domain.

## Working with an AI assistant

`AGENTS.md` at the top of the repository, and the `AGENTS.md` in each main folder, tell an AI assistant how this site is put together and what it must not do. `CLAUDE.md` points Claude at the same file. Keep them up to date when you change how the site works.

For the full order of a build, from collecting the facts to launch, and the accounts and programs needed, see `docs/BUILD-ORDER.md`.
