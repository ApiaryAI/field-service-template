# lib/ — the working-out

Code here sits between `content/` and the pages: it defines the shape of the content, filters out what is switched off, unpublished or a sample, and builds menus, search metadata and the enquiry email. Read the top-level `AGENTS.md` first.

## Rules for this folder

- No business wording and no layout. If a string a visitor reads is needed, it comes from `content/`.
- The types here are the contract for `content/`. Add a field as optional unless every site must have it, and document it with a comment, because `README.md` and `content/AGENTS.md` describe these fields to the owner.
- Anything a page lists must go through the filter here (`on()`, `getProjects()`, `getGuides()`, `getEmployees()`, `visibleService()`), so a switched-off section or a draft can never leak onto a page or into the sitemap.
- Files that read the disk (`guides.ts`, `news.ts`) run at build time only. Do not import them from a `'use client'` file.
- `enquiry.ts`, `photos.ts` and `tracking.ts` are also loaded in the browser, so keep them small and free of server-only code.

## Files

| File | What it does |
| --- | --- |
| `sections.ts` | The `Sections` type for `content/sections.ts`; `on(key)` says whether a section is enabled; About pages, licence and insurance groups, suppliers, social profiles |
| `content.ts` | `company`, navigation links, policy links, and the types for services, clients and the team profile |
| `service-pages.ts` | The `ServicePage` type; visible service pages; `servicePagePath(slug)` |
| `service-menu.ts` | Service names, photos and card link text for menus and cards |
| `menus.ts` | `getMenus()`: the header and footer menus, built on the server |
| `projects.ts` | The `Project` type; `getProjects()` returns published, non-sample jobs; grouping by location; photo `srcSet` |
| `employees.ts` | The `Employee` type; `getEmployees()`; `getTeamLayout()` for group and location headings |
| `guides.ts` | Reads `content/guides/*.md`; front matter; drafts only in development; `MIN_PUBLISHED` (3) before the Guides link shows; refuses to publish a guide with an editorial note |
| `news.ts` | Reads `content/news/*.md` |
| `seo.ts` | `pageMetadata()`, `siteUrl()`, `IS_PRODUCTION_DEPLOYMENT`, and the business structured data on every page |
| `text.tsx` | `fill()` for `{name}` tokens, `hl()` for `*accent*` words, `withLinks()` for `[text](/path/)` |
| `enquiry.ts` | The enquiry fields and `compose()`, which writes the email text. Shared by the form and the server |
| `enquiry-server.ts` | `createEnquiryHandler()`: checks the origin, limits field lengths, accepts only the listed answers, checks photos, sends through Resend. Must never log or return what a visitor typed |
| `photos.ts` | Shrinks enquiry photos in the browser and strips location data before upload |
| `tracking.ts` | Which providers are configured, consent state, and the `trackEnquiry` / `trackAction` / `trackContactLink` calls |
| `motion-boot.ts` | The `html.motion-on` switch, set before first paint and left off for visitors who ask for reduced motion |

Changes to `enquiry-server.ts` and `tracking.ts` are covered by `scripts/test-enquiries.cjs` and `scripts/test-tracking.cjs`. Run `npm test` after touching them.
