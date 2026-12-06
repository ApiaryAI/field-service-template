# scripts/ — the checks

These run from `npm run check` and `npm test`. They are not deployed (`.vercelignore` leaves this folder out). Read the top-level `AGENTS.md` first.

## Rules for this folder

- A failing check means the site is wrong until shown otherwise. Fix the site or the content. Do not loosen a check, delete an assertion or skip a script to get a pass; if a check is itself out of date, say so and explain the change.
- The scripts hold no business values. What they expect comes from `content/checks/seo.json` and `content/checks/projects.cjs`, so the same scripts work for every site. Update those two files when the business details change.
- No new dependencies: the scripts use only Node, Python 3 and what Next.js already installs.

## Files

| File | Run by | What it checks |
| --- | --- | --- |
| `test-enquiries.cjs` | `npm test` | The enquiry endpoint: only trusted origins, field and body size limits, forged or unknown answers rejected, photo limits, bot check failing closed, safe retries, and no visitor content or provider detail leaking into a response |
| `test-tracking.cjs` | `npm test` | Tracking: actions before consent are never sent later, withdrawing consent drops what was queued, contact links are stripped of private detail, the business's own browsers can opt out with `?internal=1`, and an enquiry is counted as one lead only when it was really sent |
| `test-projects.cjs` | `npm run check:projects` (after a build) | Project pages in the built site: facts match `content/checks/projects.cjs`, photos exist with real descriptions, the project and its service page link to each other, canonical addresses and indexing match the build, the sitemap is right, and drafts and samples are left out. With projects switched off, it checks that no project page or link remains |
| `verify-seo.py` | `npm run check:seo` (after a build) | The built site against `content/checks/seo.json`: the main pages, the organisation's name, phone, email and logo, the service area, language, social image, sitemap and indexing rules, and no leftover draft notes (`ADD`, `VERIFY`). Read the script for the full list before relying on it for something specific |

`npm run check` runs, in order: type check, `npm test`, a production build with `VERCEL_ENV=production`, the project check, the search check. The last two read the build, so they cannot be run before it.
