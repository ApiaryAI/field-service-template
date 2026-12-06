# app/ — page addresses

Each folder is an address on the site; `page.tsx` inside it is the page. Read the top-level `AGENTS.md` first.

## Rules for this folder

- A page fetches from `lib/`, lays out with `components/`, and holds no business wording of its own. Wording comes from `content/`.
- Every page sets its search title, description and canonical address with `pageMetadata(path, title, description, indexable?)` from `lib/seo.ts`. Pass `false` as the last argument for sample or draft content.
- Addresses end with a slash (`/services/`), in links and in `pageMetadata`.
- A page for an optional section starts with `if (!on('section')) notFound();`.
- A page with a `[slug]` folder sets `export const dynamicParams = false` and lists its pages in `generateStaticParams`, so unknown addresses are a 404 and every real page is built ahead of time.
- Pages are server components. Do not add `'use client'` to a page; put the interactive part in a component.
- Structured data is written inline as `application/ld+json` with `<` escaped, next to the thing it describes.
- A new page must also be added to `sitemap.ts`, to the menus in `lib/menus.ts` if it should be linked, and to `content/checks/seo.json` if it is a main page.

## Files

| Path | Address | Notes |
| --- | --- | --- |
| `layout.tsx` | every page | Header, footer, fonts, site-wide search settings, business structured data, the motion switch, and tracking (production only) |
| `page.tsx` | `/` | Home. Its blocks are switched in `content/sections.ts` |
| `globals.css` | — | All styling. One `/* ---------- Name ---------- */` heading per block; class names `hk-block__part--variant`. Colours come from `content/theme.css` variables |
| `not-found.tsx` | any unknown address | The 404 page |
| `sitemap.ts`, `robots.ts` | `/sitemap.xml`, `/robots.txt` | The sitemap lists only switched-on, published, non-sample pages |
| `favicon.ico`, `icon.svg` | — | Site icons. Replace for each business |
| `services/` | `/services/`, `/services/<slug>/` | The service menu and one page per entry in `content/service-pages.ts` |
| `projects/` | `/projects/`, `/projects/<slug>/` | From `content/projects.json` |
| `guides/` | `/guides/`, `/guides/<slug>/` | From `content/guides/*.md` |
| `news/` | `/news/`, `/news/<slug>/` | From `content/news/*.md` |
| `about/` | `/about/`, `/about/<topic>/` | Topics (team, licences, history, values, suppliers, capability statement and others) come from `aboutPages()` in `lib/sections.ts` |
| `team/[slug]/` | `/team/<slug>/` | One staff profile. The team list itself is `/about/team/` |
| `contact/` | `/contact/` | Contact details and the enquiry form |
| `careers/`, `safety/`, `gallery/`, `responsibility/`, `fleet/` | same names | Optional sections; each is a 404 while switched off |
| `privacy/`, `terms/`, `cookies/`, `accessibility/` | same names | Website policies from `content/policies.tsx`. Always on |
| `privacy-policy/`, `terms-of-service/` | same names | The business's own policies from `content/business-policies.json`. A 404 unless `businessPolicies` is on and the entry exists. Do not link to them unless they are on |
| `api/enquiries/route.ts` | `POST /api/enquiries/` | The only server code that runs per request. It delivers the enquiry email. It must never log what a visitor typed |
