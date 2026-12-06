# content/ — everything a business changes

This is the only folder that should name the business. Read the top-level `AGENTS.md` first. The owner's field-by-field guide is `README.md`.

## Rules for this folder

- Every value here is the placeholder business until replaced. Replace it with facts the business has given you; never fill a gap with something plausible.
- Keep each file's shape. The shapes are typed in `lib/` (named beside each file below); if `npm run typecheck` fails after a content edit, the content is wrong, not the type.
- Wording can use `{name}`, `{phone}` and `{email}`, which are filled from `site.ts`. `*words*` shows in the accent colour. Links inside service and question text are written `[link text](/path/)`.
- Photo fields hold a path under `public/`. See "Photos and files in public/" in the top-level `AGENTS.md` for sizes and naming.
- A slug is the page's permanent address. Lowercase, hyphens, no dates.

## Files

| File | Holds | Shape defined in |
| --- | --- | --- |
| `site.ts` | Identity: website address, trading and legal name, phone, email, address, office hours, search title and description, logo, social image, service area, language | used directly |
| `copy.ts` | Wording for the fixed pages: home, about, contact, services list, projects, guides, calls to action, footer, 404 | used directly |
| `business.ts` | `services` (what the business offers and its name in the enquiry form), `sectors`, `directory`, `teamProfile`, `clients` | `lib/content.ts` |
| `service-pages.ts` | One entry per service page: slug, title, description, intro, sections, questions, checklists. `mainServicePages` maps each service id to its main page | `lib/service-pages.ts` |
| `service-menu.ts` | `serviceGroups` (groups on the Services page and header menu) and `serviceMenu` (each page's card summary, photo, related services). Every service page appears in exactly one group | `lib/service-menu.ts` |
| `sections.ts` | The on/off switch and the content for every optional section: licences, insurance, memberships, suppliers, team settings, history, values, capability statement, socials, news, careers, safety, gallery, fleet and more | `lib/sections.ts` |
| `employees.json` | Staff profiles: slug, name, role, group, location, phone, email, photo, bio, work history, `serviceDuties`, `enjoys`, `example` | `lib/employees.ts` |
| `projects.json` | Completed or ongoing jobs: slug, title, summary, location, optional customer, `serviceSlug`, problem, work, outcome, status, images, `example` | `lib/projects.ts` |
| `enquiry.ts` | Enquiry form wording, the extra question and its fixed answers, "how did you find us" choices. The server accepts only the answers listed here | `lib/enquiry.ts` |
| `policies.tsx` | The four website policies (privacy, terms, cookies, accessibility) and `POLICY_UPDATED`. They must describe what this site actually does | `components/Policy.tsx` |
| `business-policies.json` | Optional: the business's own privacy policy (first entry) and terms of service (second). Empty while `businessPolicies` is off | `components/BusinessPolicy.tsx` |
| `theme.css` | Colours, font, radii, spacing, as CSS variables | read by `app/globals.css` |
| `guides/*.md` | One guide per file. The file name is the address | `lib/guides.ts` |
| `news/*.md` | One news post per file. See `news/README.md` | `lib/news.ts` |
| `checks/seo.json` | The values `scripts/verify-seo.py` expects on the built site. Update it whenever `site.ts` or the list of main pages changes | — |
| `checks/projects.cjs` | Confirmed facts of one representative project, checked by `scripts/test-projects.cjs` | — |

## Adding things

**A service.** Add or reuse an entry in `business.ts` `services`. Add the page in `service-pages.ts` (and to `mainServicePages` if it is a new service type). Add its slug to one group in `service-menu.ts` with a summary, photo and related services. Put two WebP photos in `public/services/`. Add the address to `checks/seo.json` if it is a main page.

**A project.** Add an entry to `projects.json` with the public suburb as `location` and the service page slug as `serviceSlug`. Describe the problem, the work and the outcome as they happened. Only photos the business may publish. Name the customer only with `customer`, and only with permission. `status: "published"` and no `example` flag to make it public.

**A guide.** Create `guides/<slug>.md` with front matter: `title`, `description`, `status` (`draft` or `published`), `published`, `updated`, `services`, `service_pages`, `related`, and optionally `image` (the `-1440.webp` path), `image_alt`, `image_caption`. Drafts show only in `npm run dev`. The Guides link appears on the live site once three guides are published. Write from what the business knows; do not pad.

**A news post.** Create `news/<slug>.md` with `title`, `date` (YYYY-MM-DD), `summary`, and `image` plus `image_alt`.

**A staff member.** Add to `employees.json` with a unique slug. Write the bio from what the person actually does and confirm it with them. `serviceDuties` links the person and the service page in both directions. Publish a personal phone, email or membership only with permission.

## Samples that ship with the template

Two staff, one project, three published guides and one draft guide (`guides/example-guide.md`), three news posts, sample licences, insurance, suppliers, history and values. All are fictional, and the photos are AI-made. Each must be replaced or its section switched off before a site goes live.
